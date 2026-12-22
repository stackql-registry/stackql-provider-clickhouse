--- 
title: query_api_endpoints
hide_title: false
hide_table_of_contents: false
keywords:
  - query_api_endpoints
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the query_api_endpoints resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>query_api_endpoints</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="query_api_endpoints" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.query_api_endpoints" /></td></tr>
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

Successful response.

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
    <td>Unique ID of the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="allowed_origins" /></td>
    <td><code>array</code></td>
    <td>Origins allowed by the endpoint CORS policy. (wire: allowedOrigins)</td>
</tr>
<tr>
    <td><CopyableCode code="api_key_ids" /></td>
    <td><code>array</code></td>
    <td>API key IDs allowed to call the endpoint. (wire: apiKeyIds)</td>
</tr>
<tr>
    <td><CopyableCode code="database" /></td>
    <td><code>string</code></td>
    <td>Database used by the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="owner_type" /></td>
    <td><code>string</code></td>
    <td>Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API. (user, queryApiEndpoint) (wire: ownerType)</td>
</tr>
<tr>
    <td><CopyableCode code="parameters" /></td>
    <td><code>object</code></td>
    <td>Query parameters.</td>
</tr>
<tr>
    <td><CopyableCode code="roles" /></td>
    <td><code>array</code></td>
    <td>Database roles used by the endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="sql" /></td>
    <td><code>string</code></td>
    <td>SQL executed by the endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="url" /></td>
    <td><code>string (uri)</code></td>
    <td>Public URL used to execute the endpoint. (example: https:​//queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

Successful response.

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
    <td>Unique ID of the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="allowed_origins" /></td>
    <td><code>array</code></td>
    <td>Origins allowed by the endpoint CORS policy. (wire: allowedOrigins)</td>
</tr>
<tr>
    <td><CopyableCode code="api_key_ids" /></td>
    <td><code>array</code></td>
    <td>API key IDs allowed to call the endpoint. (wire: apiKeyIds)</td>
</tr>
<tr>
    <td><CopyableCode code="database" /></td>
    <td><code>string</code></td>
    <td>Database used by the Query API endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="owner_type" /></td>
    <td><code>string</code></td>
    <td>Owner type of the Query API endpoint. Endpoints with a user owned query cannot be updated or deleted through this API. (user, queryApiEndpoint) (wire: ownerType)</td>
</tr>
<tr>
    <td><CopyableCode code="roles" /></td>
    <td><code>array</code></td>
    <td>Database roles used by the endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="url" /></td>
    <td><code>string (uri)</code></td>
    <td>Public URL used to execute the endpoint. (example: https:​//queries.clickhouse.cloud/run/00000000-0000-0000-0000-000000000000)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-endpoint_id"><code>endpoint_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns a Query API endpoint.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-limit"><code>limit</code></a></td>
    <td>Returns all active Query API endpoints for the service.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-sql"><code>sql</code></a>, <a href="#parameter-database"><code>database</code></a>, <a href="#parameter-api_key_ids"><code>api_key_ids</code></a>, <a href="#parameter-roles"><code>roles</code></a></td>
    <td></td>
    <td>Creates a Query API endpoint.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-endpoint_id"><code>endpoint_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-sql"><code>sql</code></a>, <a href="#parameter-database"><code>database</code></a>, <a href="#parameter-api_key_ids"><code>api_key_ids</code></a>, <a href="#parameter-roles"><code>roles</code></a></td>
    <td></td>
    <td>Updates a Query API endpoint.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-endpoint_id"><code>endpoint_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Deletes a Query API endpoint.</td>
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
<tr id="parameter-endpoint_id">
    <td><CopyableCode code="endpoint_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested Query API endpoint. (wire: endpointId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested service. (wire: serviceId)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Cursor returned as `nextCursor` on the previous page.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of records to return per page. Defaults to 100. Maximum is 100.</td>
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

Returns a Query API endpoint.

```sql
SELECT
id,
name,
allowed_origins,
api_key_ids,
database,
owner_type,
parameters,
roles,
sql,
url
FROM clickhouse.services.query_api_endpoints
WHERE service_id = '{{ service_id }}' -- required
AND endpoint_id = '{{ endpoint_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

Returns all active Query API endpoints for the service.

```sql
SELECT
id,
name,
allowed_origins,
api_key_ids,
database,
owner_type,
roles,
url
FROM clickhouse.services.query_api_endpoints
WHERE service_id = '{{ service_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND cursor = '{{ cursor }}'
AND limit = '{{ limit }}'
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

Creates a Query API endpoint.

```sql
INSERT INTO clickhouse.services.query_api_endpoints (
name,
sql,
database,
parameters,
api_key_ids,
roles,
allowed_origins,
service_id,
organization_id
)
SELECT 
'{{ name }}' /* required */,
'{{ sql }}' /* required */,
'{{ database }}' /* required */,
'{{ parameters }}',
'{{ api_key_ids }}' /* required */,
'{{ roles }}' /* required */,
'{{ allowed_origins }}',
'{{ service_id }}',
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
- name: query_api_endpoints
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the query_api_endpoints resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the query_api_endpoints resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the Query API endpoint.
    - name: sql
      value: "{{ sql }}"
      description: |
        SQL executed by the endpoint.
    - name: database
      value: "{{ database }}"
      description: |
        Database used by the Query API endpoint.
    - name: parameters
      value: "{{ parameters }}"
      description: |
        Default query parameters.
      default: [object Object]
    - name: api_key_ids
      value:
        - "{{ api_key_ids }}"
      description: |
        API key IDs allowed to call the endpoint.
    - name: roles
      value:
        - "{{ roles }}"
      description: |
        Database roles used by the endpoint.
    - name: allowed_origins
      value:
        - "{{ allowed_origins }}"
      description: |
        Origins allowed by the endpoint CORS policy.
      default: 
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

Updates a Query API endpoint.

```sql
REPLACE clickhouse.services.query_api_endpoints
SET 
name = '{{ name }}',
sql = '{{ sql }}',
database = '{{ database }}',
parameters = '{{ parameters }}',
api_key_ids = '{{ api_key_ids }}',
roles = '{{ roles }}',
allowed_origins = '{{ allowed_origins }}'
WHERE 
service_id = '{{ service_id }}' --required
AND endpoint_id = '{{ endpoint_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
AND name = '{{ name }}' --required
AND sql = '{{ sql }}' --required
AND database = '{{ database }}' --required
AND api_key_ids = '{{ api_key_ids }}' --required
AND roles = '{{ roles }}' --required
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

Deletes a Query API endpoint.

```sql
DELETE FROM clickhouse.services.query_api_endpoints
WHERE service_id = '{{ service_id }}' --required
AND endpoint_id = '{{ endpoint_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>
