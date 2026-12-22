--- 
title: data_apis
hide_title: false
hide_table_of_contents: false
keywords:
  - data_apis
  - postgres
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_apis resource in the clickhouse postgres service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_apis</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_apis" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.postgres.data_apis" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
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
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Audience (`aud`) that tokens must carry: the project, client or API ID the login provider issues them for. When unset, the audience is not checked, and any token from the issuer is accepted. (example: my-app)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the Data API was turned on, in ISO-8601 format. (example: 2026-11-23T10:00:00Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="database" /></td>
    <td><code>string</code></td>
    <td>Database the Data API serves. (example: app)</td>
</tr>
<tr>
    <td><CopyableCode code="issuer" /></td>
    <td><code>string</code></td>
    <td>Issuer (`iss`) that tokens must carry. (example: https:​//auth.example.com/)</td>
</tr>
<tr>
    <td><CopyableCode code="keys_url" /></td>
    <td><code>string</code></td>
    <td>HTTPS URL of the login provider’s public keys (JWKS), on port 443 and without credentials or a fragment. For Microsoft Entra, use your tenant’s URL with its tenant ID: the shared `common` and `organizations` URLs are refused. (example: https:​//auth.example.com/.well-known/jwks.json) (wire: keysUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="role_claim" /></td>
    <td><code>string</code></td>
    <td>Path of the token claim that names the Postgres role, such as `.role` or `.app."role"`. A token runs as the role its claim names, or as `authenticated` without the claim; a request without a token runs as `anonymous`. (example: .role) (wire: roleClaim)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the Data API: one of 'provisioning', 'ready', 'failed', 'deleting'. More states may be added. It is `provisioning` for a few minutes after it is turned on, then `ready` once it serves requests, or `failed` if it can't. (example: ready)</td>
</tr>
<tr>
    <td><CopyableCode code="url" /></td>
    <td><code>string</code></td>
    <td>Base URL of the Data API. Tables, views and functions are under it. (example: https:​//pg1a2b3c4d5e6f7g8h9j0k1m2n3.dataapi.c0.us-west-2.aws.pg.clickhouse.cloud/app/rest/v1)</td>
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
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the Data API of a Postgres service, or 404 if it is off. The Data API is available only for organizations with the feature enabled.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-database"><code>database</code></a>, <a href="#parameter-keys_url"><code>keys_url</code></a>, <a href="#parameter-issuer"><code>issuer</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Turns on the Data API for one database of a Postgres service, signed in through the given login provider. It returns at once with state `provisioning`. It creates the `authenticator`, `authenticated`, `anonymous` and `anon` roles if they don't exist, and the `auth` schema helpers in the database; they stay after the Data API is turned off. Returns 409, with the reason in its message, if something in the database stops it from turning on. Refused for read replicas and while it is on for another database. The Data API is available only for organizations with the feature enabled.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Changes the login provider of a Postgres service's Data API. At least one field is required; fields not sent keep their value. It returns at once, and `state` is `provisioning` until the new provider takes effect. The Data API is available only for organizations with the feature enabled.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Turns off the Data API of a Postgres service. Apps calling its URL stop working. The roles, `auth` schema helpers and grants stay in the database. The Data API is available only for organizations with the feature enabled.</td>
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
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the Data API of a Postgres service, or 404 if it is off. The Data API is available only for organizations with the feature enabled.

```sql
SELECT
audience,
created_at,
database,
issuer,
keys_url,
role_claim,
state,
url
FROM clickhouse.postgres.data_apis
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Turns on the Data API for one database of a Postgres service, signed in through the given login provider. It returns at once with state `provisioning`. It creates the `authenticator`, `authenticated`, `anonymous` and `anon` roles if they don't exist, and the `auth` schema helpers in the database; they stay after the Data API is turned off. Returns 409, with the reason in its message, if something in the database stops it from turning on. Refused for read replicas and while it is on for another database. The Data API is available only for organizations with the feature enabled.

```sql
INSERT INTO clickhouse.postgres.data_apis (
database,
keys_url,
audience,
issuer,
role_claim,
postgres_id,
organization_id
)
SELECT 
'{{ database }}' /* required */,
'{{ keys_url }}' /* required */,
'{{ audience }}',
'{{ issuer }}' /* required */,
'{{ role_claim }}',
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
- name: data_apis
  props:
    - name: postgres_id
      value: "{{ postgres_id }}"
      description: Required parameter for the data_apis resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the data_apis resource.
    - name: database
      value: "{{ database }}"
      description: |
        Database to serve. Its name must start with a letter or underscore and contain only letters, numbers and underscores. It can’t be \`ubi_admin\` or a template database.
    - name: keys_url
      value: "{{ keys_url }}"
      description: |
        HTTPS URL of the login provider’s public keys (JWKS), on port 443 and without credentials or a fragment. For Microsoft Entra, use your tenant’s URL with its tenant ID: the shared \`common\` and \`organizations\` URLs are refused.
    - name: audience
      value: "{{ audience }}"
      description: |
        Audience (\`aud\`) that tokens must carry: the project, client or API ID the login provider issues them for. When unset, the audience is not checked, and any token from the issuer is accepted. It is required when every app that uses the login provider shares the issuer, as with Google, Apple and Microsoft personal accounts.
    - name: issuer
      value: "{{ issuer }}"
      description: |
        Issuer (\`iss\`) that tokens must carry.
    - name: role_claim
      value: "{{ role_claim }}"
      description: |
        Path of the token claim that names the Postgres role, such as \`.role\` or \`.app."role"\`. A token runs as the role its claim names, or as \`authenticated\` without the claim; a request without a token runs as \`anonymous\`. Defaults to \`.role\`.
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Changes the login provider of a Postgres service's Data API. At least one field is required; fields not sent keep their value. It returns at once, and `state` is `provisioning` until the new provider takes effect. The Data API is available only for organizations with the feature enabled.

```sql
UPDATE clickhouse.postgres.data_apis
SET 
keys_url = '{{ keys_url }}',
audience = '{{ audience }}',
issuer = '{{ issuer }}',
role_claim = '{{ role_claim }}'
WHERE 
postgres_id = '{{ postgres_id }}' --required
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Turns off the Data API of a Postgres service. Apps calling its URL stop working. The roles, `auth` schema helpers and grants stay in the database. The Data API is available only for organizations with the feature enabled.

```sql
DELETE FROM clickhouse.postgres.data_apis
WHERE postgres_id = '{{ postgres_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>
