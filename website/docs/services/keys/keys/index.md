--- 
title: keys
hide_title: false
hide_table_of_contents: false
keywords:
  - keys
  - keys
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the keys resource in the clickhouse keys service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.keys.keys" /></td></tr>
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
    <td>Unique API key ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the key</td>
</tr>
<tr>
    <td><CopyableCode code="assigned_roles" /></td>
    <td><code>array</code></td>
    <td>Custom roles and System roles assigned to this API key (wire: assignedRoles)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key was created. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="expire_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601. (example: 2027-03-26T00:00:00Z) (wire: expireAt)</td>
</tr>
<tr>
    <td><CopyableCode code="ip_access_list" /></td>
    <td><code>array</code></td>
    <td>List of IP addresses allowed to access the API using this key (wire: ipAccessList)</td>
</tr>
<tr>
    <td><CopyableCode code="key_suffix" /></td>
    <td><code>string</code></td>
    <td>Last 4 letters of the key. (wire: keySuffix)</td>
</tr>
<tr>
    <td><CopyableCode code="roles" /></td>
    <td><code>array</code></td>
    <td>DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the key: 'enabled', 'disabled'. (enabled, disabled)</td>
</tr>
<tr>
    <td><CopyableCode code="used_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601. (example: 2026-03-26T21:04:52Z) (wire: usedAt)</td>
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
    <td>Unique API key ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the key</td>
</tr>
<tr>
    <td><CopyableCode code="assigned_roles" /></td>
    <td><code>array</code></td>
    <td>Custom roles and System roles assigned to this API key (wire: assignedRoles)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key was created. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="expire_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601. (example: 2027-03-26T00:00:00Z) (wire: expireAt)</td>
</tr>
<tr>
    <td><CopyableCode code="ip_access_list" /></td>
    <td><code>array</code></td>
    <td>List of IP addresses allowed to access the API using this key (wire: ipAccessList)</td>
</tr>
<tr>
    <td><CopyableCode code="key_suffix" /></td>
    <td><code>string</code></td>
    <td>Last 4 letters of the key. (wire: keySuffix)</td>
</tr>
<tr>
    <td><CopyableCode code="roles" /></td>
    <td><code>array</code></td>
    <td>DEPRECATED. Use `assignedRoles` instead. List of roles assigned to the key. For organizations that have migrated to custom roles, this field is frozen at the pre-migration value and does not reflect current role assignments.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the key: 'enabled', 'disabled'. (enabled, disabled)</td>
</tr>
<tr>
    <td><CopyableCode code="used_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Timestamp the key was used last time, with one-minute precision. If not present the key was never used. ISO-8601. (example: 2026-03-26T21:04:52Z) (wire: usedAt)</td>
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
    <td><a href="#parameter-key_id"><code>key_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns a single key details.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>Returns a list of keys in the organization, ordered by creation date, oldest first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a></td>
    <td></td>
    <td>Creates new API key.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-key_id"><code>key_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Updates API key properties.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-key_id"><code>key_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Deletes API key. Only a key not used to authenticate the active request can be deleted.</td>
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
<tr id="parameter-key_id">
    <td><CopyableCode code="key_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the key to delete. (wire: keyId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque cursor from a previous response's `nextCursor`, marking where to resume the list.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of results to return.</td>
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

Returns a single key details.

```sql
SELECT
id,
name,
assigned_roles,
created_at,
expire_at,
ip_access_list,
key_suffix,
roles,
state,
used_at
FROM clickhouse.keys.keys
WHERE key_id = '{{ key_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

Returns a list of keys in the organization, ordered by creation date, oldest first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.

```sql
SELECT
id,
name,
assigned_roles,
created_at,
expire_at,
ip_access_list,
key_suffix,
roles,
state,
used_at
FROM clickhouse.keys.keys
WHERE organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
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

Creates new API key.

```sql
INSERT INTO clickhouse.keys.keys (
name,
expire_at,
state,
hash_data,
roles,
assigned_role_ids,
ip_access_list,
organization_id
)
SELECT 
'{{ name }}' /* required */,
'{{ expire_at }}',
'{{ state }}',
'{{ hash_data }}',
'{{ roles }}',
'{{ assigned_role_ids }}',
'{{ ip_access_list }}',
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
- name: keys
  props:
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the keys resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the key.
    - name: expire_at
      value: "{{ expire_at }}"
      description: |
        Timestamp the key expires. If not present, \`null\` or is empty the key never expires. ISO-8601.
    - name: state
      value: "{{ state }}"
      description: |
        Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.
      valid_values: ['enabled', 'disabled']
    - name: hash_data
      value:
        keyIdHash: "{{ keyIdHash }}"
        keyIdSuffix: "{{ keyIdSuffix }}"
        keySecretHash: "{{ keySecretHash }}"
    - name: roles
      value:
        - "{{ roles }}"
      description: |
        DEPRECATED. Use \`assignedRoleIds\` instead. List of roles assigned to the key. Contains at least 1 element.
    - name: assigned_role_ids
      value:
        - "{{ assigned_role_ids }}"
      description: |
        Array of role UUIDs to assign to the API key
    - name: ip_access_list
      description: |
        List of IP addresses allowed to access the API using this key
      value:
        - source: "{{ source }}"
          description: "{{ description }}"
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

Updates API key properties.

```sql
UPDATE clickhouse.keys.keys
SET 
name = '{{ name }}',
roles = '{{ roles }}',
assigned_role_ids = '{{ assigned_role_ids }}',
expire_at = '{{ expire_at }}',
state = '{{ state }}',
ip_access_list = '{{ ip_access_list }}'
WHERE 
key_id = '{{ key_id }}' --required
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

Deletes API key. Only a key not used to authenticate the active request can be deleted.

```sql
DELETE FROM clickhouse.keys.keys
WHERE key_id = '{{ key_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>
