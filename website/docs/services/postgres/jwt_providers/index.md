--- 
title: jwt_providers
hide_title: false
hide_table_of_contents: false
keywords:
  - jwt_providers
  - postgres
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the jwt_providers resource in the clickhouse postgres service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>jwt_providers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="jwt_providers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.postgres.jwt_providers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the JWT provider.</td>
</tr>
<tr>
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 255 characters. Use the Postgres service ID unless the identity provider cannot issue tokens with a custom audience. (example: f71df78e-ddad-82d0-8dfa-abbec741b82e)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="issuer" /></td>
    <td><code>string</code></td>
    <td>Expected `iss` claim of the tokens, matched exactly, including any trailing slash. Printable ASCII without whitespace, at most 255 characters. Cannot be changed after creation. An issuer can have several providers, one per audience. (example: https:​//auth.example.com)</td>
</tr>
<tr>
    <td><CopyableCode code="jwks_url" /></td>
    <td><code>string</code></td>
    <td>Public `https:​//` URL of the JSON Web Key Set used to verify token signatures, at most 2048 characters. The key set must contain an RS256, ES256 or ES384 signing key; it is fetched and validated when the provider is created or the URL is changed. (example: https:​//auth.example.com/.well-known/jwks.json) (wire: jwksUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="subjects" /></td>
    <td><code>object</code></td>
    <td>Map of token subject, the `sub` claim, to the database role it logs in as. A subject that is not listed is denied. At most 100 subjects; each role name is at most 63 printable ASCII characters and must be a member of `chpg_jwt`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the JWT provider.</td>
</tr>
<tr>
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 255 characters. Use the Postgres service ID unless the identity provider cannot issue tokens with a custom audience. (example: f71df78e-ddad-82d0-8dfa-abbec741b82e)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="issuer" /></td>
    <td><code>string</code></td>
    <td>Expected `iss` claim of the tokens, matched exactly, including any trailing slash. Printable ASCII without whitespace, at most 255 characters. Cannot be changed after creation. An issuer can have several providers, one per audience. (example: https:​//auth.example.com)</td>
</tr>
<tr>
    <td><CopyableCode code="jwks_url" /></td>
    <td><code>string</code></td>
    <td>Public `https:​//` URL of the JSON Web Key Set used to verify token signatures, at most 2048 characters. The key set must contain an RS256, ES256 or ES384 signing key; it is fetched and validated when the provider is created or the URL is changed. (example: https:​//auth.example.com/.well-known/jwks.json) (wire: jwksUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="subjects" /></td>
    <td><code>object</code></td>
    <td>Map of token subject, the `sub` claim, to the database role it logs in as. A subject that is not listed is denied. At most 100 subjects; each role name is at most 63 printable ASCII characters and must be a member of `chpg_jwt`.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-jwt_provider_id"><code>jwt_provider_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns one JWT authentication provider of a Postgres service.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the JWT authentication providers of a Postgres service. Members of the `chpg_jwt` database role log in with a JWT from a provider instead of a password. With no `subjects`, the token subject must be the role name. A read replica uses the providers of its parent service and rejects changes.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-issuer"><code>issuer</code></a>, <a href="#parameter-audience"><code>audience</code></a>, <a href="#parameter-jwks_url"><code>jwks_url</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Adds a JWT authentication provider to a Postgres service. Members of the `chpg_jwt` database role log in with a JWT from a provider instead of a password. With no `subjects`, the token subject must be the role name. A service has at most 5 providers. The change can take a moment to take effect. Returns 400 when a field value is invalid, the JWKS URL is unreachable or serves no supported signing key, the service is a read replica, or the service is managed by the Vercel integration. A 400 is also returned when the service already has 5 providers.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-jwt_provider_id"><code>jwt_provider_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Changes the audience, JWKS URL or subject map of a JWT authentication provider. At least one field is required; a field left out is unchanged. `subjects` replaces the whole map, and `null` removes it. The change can take a moment to take effect. Returns 400 when a field value is invalid, the JWKS URL is unreachable or serves no supported signing key, the service is a read replica, or the service is managed by the Vercel integration.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-jwt_provider_id"><code>jwt_provider_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Removes a JWT authentication provider from a Postgres service. Tokens from the provider are no longer accepted. Returns 400 when the service is a read replica or is managed by the Vercel integration.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-jwt_provider_id">
    <td><CopyableCode code="jwt_provider_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the JWT authentication provider. (wire: jwtProviderId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-postgres_id">
    <td><CopyableCode code="postgres_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Postgres service. (wire: postgresId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns one JWT authentication provider of a Postgres service.

```sql
SELECT
id,
audience,
created_at,
issuer,
jwks_url,
subjects
FROM clickhouse.postgres.jwt_providers
WHERE postgres_id = '{{ postgres_id }}' -- required
AND jwt_provider_id = '{{ jwt_provider_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the JWT authentication providers of a Postgres service. Members of the `chpg_jwt` database role log in with a JWT from a provider instead of a password. With no `subjects`, the token subject must be the role name. A read replica uses the providers of its parent service and rejects changes.

```sql
SELECT
id,
audience,
created_at,
issuer,
jwks_url,
subjects
FROM clickhouse.postgres.jwt_providers
WHERE postgres_id = '{{ postgres_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Adds a JWT authentication provider to a Postgres service. Members of the `chpg_jwt` database role log in with a JWT from a provider instead of a password. With no `subjects`, the token subject must be the role name. A service has at most 5 providers. The change can take a moment to take effect. Returns 400 when a field value is invalid, the JWKS URL is unreachable or serves no supported signing key, the service is a read replica, or the service is managed by the Vercel integration. A 400 is also returned when the service already has 5 providers.

```sql
INSERT INTO clickhouse.postgres.jwt_providers (
issuer,
audience,
jwks_url,
subjects,
postgres_id,
organization_id
)
SELECT 
'{{ issuer }}' /* required */,
'{{ audience }}' /* required */,
'{{ jwks_url }}' /* required */,
'{{ subjects }}',
'{{ postgres_id }}',
'{{ organization_id }}'
RETURNING
request_id,
result,
status
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: jwt_providers
  props:
    - name: postgres_id
      value: "{{ postgres_id }}"
      description: Required parameter for the jwt_providers resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the jwt_providers resource.
    - name: issuer
      value: "{{ issuer }}"
      description: |
        Expected \`iss\` claim of the tokens, matched exactly, including any trailing slash. Printable ASCII without whitespace, at most 255 characters. Cannot be changed after creation. An issuer can have several providers, one per audience.
    - name: audience
      value: "{{ audience }}"
      description: |
        Expected \`aud\` claim of the tokens. Printable ASCII without whitespace, at most 255 characters. Use the Postgres service ID unless the identity provider cannot issue tokens with a custom audience.
    - name: jwks_url
      value: "{{ jwks_url }}"
      description: |
        Public \`https://\` URL of the JSON Web Key Set used to verify token signatures, at most 2048 characters. The key set must contain an RS256, ES256 or ES384 signing key; it is fetched and validated when the provider is created or the URL is changed.
    - name: subjects
      value: "{{ subjects }}"
      description: |
        Map of token subject, the \`sub\` claim, to the database role it logs in as. A subject that is not listed is denied. At most 100 subjects; each role name is at most 63 printable ASCII characters and must be a member of \`chpg_jwt\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Changes the audience, JWKS URL or subject map of a JWT authentication provider. At least one field is required; a field left out is unchanged. `subjects` replaces the whole map, and `null` removes it. The change can take a moment to take effect. Returns 400 when a field value is invalid, the JWKS URL is unreachable or serves no supported signing key, the service is a read replica, or the service is managed by the Vercel integration.

```sql
UPDATE clickhouse.postgres.jwt_providers
SET 
audience = '{{ audience }}',
jwks_url = '{{ jwks_url }}',
subjects = '{{ subjects }}'
WHERE 
postgres_id = '{{ postgres_id }}' --required
AND jwt_provider_id = '{{ jwt_provider_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
RETURNING
request_id,
result,
status;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Removes a JWT authentication provider from a Postgres service. Tokens from the provider are no longer accepted. Returns 400 when the service is a read replica or is managed by the Vercel integration.

```sql
DELETE FROM clickhouse.postgres.jwt_providers
WHERE postgres_id = '{{ postgres_id }}' --required
AND jwt_provider_id = '{{ jwt_provider_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>
