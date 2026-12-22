#!/usr/bin/env node

// Post-generation fixes for things the generator cannot express. Idempotent;
// re-run after every generate. Validates and fails without writing.
//
// 1. Organization-root server override. Every service is generated on the
//    org-scoped server template (https://api.clickhouse.cloud/v1/
//    organizations/{organizationId}, organizationId via x-stackQL-envVar
//    CLICKHOUSE_ORG_ID). The organization list/get/update operations are the
//    exception: they address the API base directly, so the two root path
//    items in organizations.yaml get a path-level `servers` override back to
//    https://api.clickhouse.cloud. any-sdk resolves servers operation ->
//    path item -> document, so the override wins for these operations only.
//    It has to be applied here because the normalize step strips path-level
//    servers from provider-dev/source.
//
// 2. Cursor pagination. Since the 2026-12 refresh every cursor-paginated
//    list (organizations, roles, keys, regions, warehouses, notifications,
//    clickpipes, snapshots, Postgres backups, query API endpoints, saved
//    queries, the query and schema advisors, the UDF lists) pages with
//    `cursor` (query) / top-level `$.nextCursor` (body). Every service with
//    at least one list taking a `cursor` query parameter gets a
//    document-level x-stackQL-config pagination block (the k8s precedent);
//    operations whose response carries no nextCursor (single reads, writes,
//    the limit/offset windows) stop after one page. The udfs service must
//    have cursor lists, as before.
//
// 3. snake_case surface. `request.nativeCasing: camel` on every method of
//    every service, paired with `snake_case_aliases: true` on the provider
//    config (Makefile PROVIDER_CONFIG): snake_case WHERE / INSERT keys
//    resolve against the camelCase wire parameters and body attributes, and
//    SELECT / DESCRIBE columns present as snake aliases. The wire casing is
//    untouched; nested JSON blob contents keep wire casing. The oci
//    provider precedent (any-sdk v0.5.4-alpha01 primitives).
//
// Usage: node provider-dev/scripts/post_process.mjs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import { ORG_ROOT_PATHS, API_BASE_URL } from './lib/spec_helpers.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const servicesDir = path.join(repoRoot, 'provider-dev', 'openapi', 'src', 'clickhouse', 'v00.00.00000', 'services');
const orgSpecPath = path.join(servicesDir, 'organizations.yaml');

if (!fs.existsSync(orgSpecPath)) {
  console.error(`Error: ${orgSpecPath} not found - run the generate step first`);
  process.exit(1);
}

const doc = yaml.load(fs.readFileSync(orgSpecPath, 'utf8'));
const errors = [];
let applied = 0;
for (const p of ORG_ROOT_PATHS) {
  const item = doc.paths?.[p];
  if (!item) { errors.push(`organizations.yaml: expected organization-root path ${p} is missing`); continue; }
  item.servers = [{ url: API_BASE_URL }];
  applied++;
}
// every other path in every service must be org-relative (no /v1/ prefix)
for (const f of fs.readdirSync(servicesDir).filter((x) => x.endsWith('.yaml'))) {
  const d = f === 'organizations.yaml' ? doc : yaml.load(fs.readFileSync(path.join(servicesDir, f), 'utf8'));
  for (const p of Object.keys(d.paths || {})) {
    if (ORG_ROOT_PATHS.includes(p)) continue;
    if (p.startsWith('/v1/')) errors.push(`${f}: path ${p} was not rebased onto the org-scoped server`);
  }
  const srv = d.servers?.[0];
  if (!srv?.variables?.organization_id?.['x-stackQL-envVar']) errors.push(`${f}: top-level server lacks the organization_id x-stackQL-envVar variable`);
}
// cursor pagination config on every service with a cursor-paginated list
const PAGINATION = {
  requestToken: { key: 'cursor', location: 'query' },
  responseToken: { key: '$.nextCursor', location: 'body' }
};
const loaded = new Map([['organizations.yaml', doc]]);
const loadDoc = (f) => {
  if (!loaded.has(f)) loaded.set(f, yaml.load(fs.readFileSync(path.join(servicesDir, f), 'utf8')));
  return loaded.get(f);
};
const paginated = [];
for (const f of fs.readdirSync(servicesDir).filter((x) => x.endsWith('.yaml')).sort()) {
  const d = loadDoc(f);
  const cursorLists = Object.values(d.paths || {}).filter((item) => (item.get?.parameters || []).some((p) => p.name === 'cursor' && p.in === 'query'));
  if (cursorLists.length === 0) continue;
  d['x-stackQL-config'] = { ...(d['x-stackQL-config'] || {}), pagination: PAGINATION };
  paginated.push(`${f.replace(/\.yaml$/, '')} (${cursorLists.length})`);
}
if (!fs.existsSync(path.join(servicesDir, 'udfs.yaml'))) errors.push('udfs.yaml not found - the udfs service is expected from the refreshed spec');
else if (!paginated.some((x) => x.startsWith('udfs '))) errors.push('udfs.yaml: expected cursor-paginated list operations, found none');
// nativeCasing: camel on every method of every service
const docsByFile = new Map();
let casedMethods = 0;
for (const f of fs.readdirSync(servicesDir).filter((x) => x.endsWith('.yaml'))) {
  const d = loadDoc(f);
  const resources = d.components?.['x-stackQL-resources'] || {};
  if (Object.keys(resources).length === 0) errors.push(`${f}: no x-stackQL-resources`);
  for (const res of Object.values(resources)) {
    for (const method of Object.values(res.methods || {})) {
      method.request = { ...(method.request || {}), nativeCasing: 'camel' };
      casedMethods++;
    }
  }
  docsByFile.set(f, d);
}
if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} error(s), nothing written:`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
for (const [f, d] of docsByFile) fs.writeFileSync(path.join(servicesDir, f), yaml.dump(d, { lineWidth: -1, noRefs: true }));
console.log(`post_process: request.nativeCasing: camel on ${casedMethods} methods across ${docsByFile.size} services`);
console.log(`post_process: pinned ${applied} organization-root path item(s) to ${API_BASE_URL} in organizations.yaml; cursor pagination config on ${paginated.length} services: ${paginated.join(', ')}`);
