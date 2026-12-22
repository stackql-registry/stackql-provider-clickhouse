--- 
title: apps
hide_title: false
hide_table_of_contents: false
keywords:
  - apps
  - clickstack
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the apps resource in the clickhouse clickstack service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>apps</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="apps" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.clickstack.apps" /></td></tr>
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
    <td><code>string</code></td>
    <td>App ID (example: 507f1f77bcf86cd799439011)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>App name (example: Checkout health)</td>
</tr>
<tr>
    <td><CopyableCode code="version_id" /></td>
    <td><code>string</code></td>
    <td>Id of the current version. Changes whenever code or purpose changes. (example: 507f1f77bcf86cd799439014) (wire: versionId)</td>
</tr>
<tr>
    <td><CopyableCode code="can_change_is_shared" /></td>
    <td><code>boolean</code></td>
    <td>Whether the caller may change `isShared`: true only for the app's creator. An Update App that changes `isShared` when this is false is rejected with 403. (wire: canChangeIsShared)</td>
</tr>
<tr>
    <td><CopyableCode code="code" /></td>
    <td><code>string</code></td>
    <td>The current version's TSX source. Null if the app has no version yet.</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp (example: 2026-01-01T00:00:00.000Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="is_shared" /></td>
    <td><code>boolean</code></td>
    <td>Whether the whole team can see and edit the app (wire: isShared)</td>
</tr>
<tr>
    <td><CopyableCode code="manifest" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="purpose" /></td>
    <td><code>string</code></td>
    <td>The current version's purpose. Null if the app has no version yet.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The app's tags</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last update timestamp (example: 2026-06-15T10:30:00.000Z) (wire: updatedAt)</td>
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
    <td><code>string</code></td>
    <td>App ID (example: 507f1f77bcf86cd799439011)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>App name (example: Checkout health)</td>
</tr>
<tr>
    <td><CopyableCode code="version_id" /></td>
    <td><code>string</code></td>
    <td>Id of the current version. Changes whenever code or purpose changes. (example: 507f1f77bcf86cd799439014) (wire: versionId)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp (example: 2026-01-01T00:00:00.000Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="is_shared" /></td>
    <td><code>boolean</code></td>
    <td>Whether the whole team can see and edit the app (wire: isShared)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The app's tags</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last update timestamp (example: 2026-06-15T10:30:00.000Z) (wire: updatedAt)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_stack_app_id"><code>click_stack_app_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Gets an app with its current code, purpose, and manifest. The response, without `id`, `versionId`, `createdAt`, `updatedAt`, `manifest`, and `canChangeIsShared`, is a valid body for Update App.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-offset"><code>offset</code></a>, <a href="#parameter-tags"><code>tags</code></a></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Lists the apps the caller can see: their own and those shared with the team. Code, purpose, and manifest are omitted; get an app by id for them. Pass `tags` to list only apps with every one of those tags. Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-code"><code>code</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Creates an app from TSX source. The code is compiled on save, and the manifest's queries are read from it; a compile error is a 400. The app is owned by the API key's user and is shared with the team unless `isShared` is false.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_stack_app_id"><code>click_stack_app_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-is_shared"><code>is_shared</code></a>, <a href="#parameter-code"><code>code</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Replaces an app's name, sharing, tags, code, and purpose. `isShared` is required; an omitted purpose or tags reset to empty. The manifest can't be set: its queries are read from the code. When the code or purpose changes, a new version is saved; the old one stays in the app's version history. The last write wins: a build running in the app builder can replace the version afterwards.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_stack_app_id"><code>click_stack_app_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Deletes an app with its version history and builder chat. A running build is cancelled first.</td>
</tr>
<tr>
    <td><a href="#validate"><CopyableCode code="validate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-code"><code>code</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Checks an app body without saving it: validates the fields and compiles the code. Intended for plan-time checks in tools such as Terraform.</td>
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
<tr id="parameter-click_stack_app_id">
    <td><CopyableCode code="click_stack_app_id" /></td>
    <td><code>string</code></td>
    <td>id parameter (wire: clickStackAppId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-serviceId">
    <td><CopyableCode code="serviceId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickStack service.</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickStack service. (wire: serviceId)</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of results to return.</td>
</tr>
<tr id="parameter-offset">
    <td><CopyableCode code="offset" /></td>
    <td><code>integer</code></td>
    <td>Number of results to skip before returning.</td>
</tr>
<tr id="parameter-tags">
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Only return apps that have every one of the given tags. Repeat the parameter to pass several tags. `totalCount` counts only the matching apps.</td>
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Gets an app with its current code, purpose, and manifest. The response, without `id`, `versionId`, `createdAt`, `updatedAt`, `manifest`, and `canChangeIsShared`, is a valid body for Update App.

```sql
SELECT
id,
name,
version_id,
can_change_is_shared,
code,
created_at,
is_shared,
manifest,
purpose,
tags,
updated_at
FROM clickhouse.clickstack.apps
WHERE service_id = '{{ service_id }}' -- required
AND click_stack_app_id = '{{ click_stack_app_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Lists the apps the caller can see: their own and those shared with the team. Code, purpose, and manifest are omitted; get an app by id for them. Pass `tags` to list only apps with every one of those tags. Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.

```sql
SELECT
id,
name,
version_id,
created_at,
is_shared,
tags,
updated_at
FROM clickhouse.clickstack.apps
WHERE service_id = '{{ service_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND limit = '{{ limit }}'
AND offset = '{{ offset }}'
AND tags = '{{ tags }}'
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Creates an app from TSX source. The code is compiled on save, and the manifest's queries are read from it; a compile error is a 400. The app is owned by the API key's user and is shared with the team unless `isShared` is false.

```sql
INSERT INTO clickhouse.clickstack.apps (
name,
is_shared,
tags,
code,
purpose,
service_id,
organization_id
)
SELECT 
'{{ name }}' /* required */,
{{ is_shared }},
'{{ tags }}',
'{{ code }}' /* required */,
'{{ purpose }}',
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
- name: apps
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the apps resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the apps resource.
    - name: name
      value: "{{ name }}"
      description: |
        App name. Must not be blank or start or end with whitespace.
    - name: is_shared
      value: {{ is_shared }}
      description: |
        Whether the whole team can see and edit the app. When false, only the app's creator (the API key's user) can. Only the creator can change it.
    - name: tags
      value:
        - "{{ tags }}"
      description: |
        Tags for finding the app, as on dashboards. Exact duplicates are removed. On Update App, an omitted value clears them.
    - name: code
      value: "{{ code }}"
      description: |
        The app's TSX source. It must default-export a React component and import only modules the app runtime provides.
    - name: purpose
      value: "{{ purpose }}"
      description: |
        What the app is for, who it helps, and how to use it. Shown on the app's About page and used as context when the app is edited in the app builder.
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Replaces an app's name, sharing, tags, code, and purpose. `isShared` is required; an omitted purpose or tags reset to empty. The manifest can't be set: its queries are read from the code. When the code or purpose changes, a new version is saved; the old one stays in the app's version history. The last write wins: a build running in the app builder can replace the version afterwards.

```sql
REPLACE clickhouse.clickstack.apps
SET 
name = '{{ name }}',
is_shared = {{ is_shared }},
tags = '{{ tags }}',
code = '{{ code }}',
purpose = '{{ purpose }}'
WHERE 
service_id = '{{ service_id }}' --required
AND click_stack_app_id = '{{ click_stack_app_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
AND name = '{{ name }}' --required
AND is_shared = {{ is_shared }} --required
AND code = '{{ code }}' --required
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Deletes an app with its version history and builder chat. A running build is cancelled first.

```sql
DELETE FROM clickhouse.clickstack.apps
WHERE service_id = '{{ service_id }}' --required
AND click_stack_app_id = '{{ click_stack_app_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="validate"
    values={[
        { label: 'validate', value: 'validate' }
    ]}
>
<TabItem value="validate">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; ClickStack: **Beta.** Checks an app body without saving it: validates the fields and compiles the code. Intended for plan-time checks in tools such as Terraform.

```sql
EXEC clickhouse.clickstack.apps.validate 
@serviceId='{{ serviceId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"name": "{{ name }}", 
"isShared": {{ isShared }}, 
"tags": "{{ tags }}", 
"code": "{{ code }}", 
"purpose": "{{ purpose }}"
}'
;
```
</TabItem>
</Tabs>
