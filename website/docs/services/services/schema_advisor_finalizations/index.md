--- 
title: schema_advisor_finalizations
hide_title: false
hide_table_of_contents: false
keywords:
  - schema_advisor_finalizations
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schema_advisor_finalizations resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schema_advisor_finalizations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schema_advisor_finalizations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.schema_advisor_finalizations" /></td></tr>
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

Schema Advisor finalization.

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
    <td><CopyableCode code="plan_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor plan. (wire: planId)</td>
</tr>
<tr>
    <td><CopyableCode code="apply_sql" /></td>
    <td><code>string</code></td>
    <td>SQL that applies the schema change to the live table. (wire: applySql)</td>
</tr>
<tr>
    <td><CopyableCode code="availability" /></td>
    <td><code>object</code></td>
    <td>Which finalization actions can run now, and why not.</td>
</tr>
<tr>
    <td><CopyableCode code="candidate_sandbox_table" /></td>
    <td><code>object</code></td>
    <td>Sandbox table with the recommended schema. While a `cutover` plan is `applied`, it holds the previous live table, with the original schema. (wire: candidateSandboxTable)</td>
</tr>
<tr>
    <td><CopyableCode code="cleanup_sql" /></td>
    <td><code>string</code></td>
    <td>SQL that drops the sandbox tables. (wire: cleanupSql)</td>
</tr>
<tr>
    <td><CopyableCode code="materialization" /></td>
    <td><code>object</code></td>
    <td>Progress of the materialize statements, read from `system.mutations` on the source table. In-place plans only, once the schema change is applied.</td>
</tr>
<tr>
    <td><CopyableCode code="materialize_sql" /></td>
    <td><code>string</code></td>
    <td>In-place plans only. One MATERIALIZE INDEX or MATERIALIZE PROJECTION statement per added index or projection, separated by semicolons. The apply covers new data only; send this SQL as `expectedSql` to run the materialize action, or run it yourself, to build them for existing data. (wire: materializeSql)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>How the schema change is applied. One of `cutover`, `in_place`. (example: cutover)</td>
</tr>
<tr>
    <td><CopyableCode code="source_table" /></td>
    <td><code>object</code></td>
    <td>Production table the plan changes. (wire: sourceTable)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Finalization status. `not_applied`: the schema change has not been applied yet; check `availability.apply` to see whether it can be, and why not. `applied`: the schema change is live and the sandbox table can be cleaned up. `cleaned_up`: the sandbox table has been dropped. Materialization of existing data is tracked separately in `materialization`. One of `not_applied`, `applied`, `cleaned_up`. (example: not_applied)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-plan_id"><code>plan_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's finalization: its status, which actions are available, and the SQL that applies the schema change and cleans up the sandbox table.</td>
</tr>
<tr>
    <td><a href="#update_status"><CopyableCode code="update_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-planId"><code>planId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-command"><code>command</code></a>, <a href="#parameter-expectedSql"><code>expectedSql</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Runs a finalization command on the plan and returns the finalization resource. `apply` swaps the sandbox table into place for a cutover plan, or makes the schema change for an in-place plan. On a cutover plan that is already `applied`, `apply` swaps the tables back and the status returns to `not_applied`. `materialize` rewrites existing rows for an in-place plan once it is `applied`; track progress in `materialization`. `cleanup` drops the sandbox table once the change is live. Send `expectedSql` with the command's SQL from the latest `GET` finalization response (`applySql`, `materializeSql` or `cleanupSql`); if it changed since then, the request fails with `FINALIZATION_SQL_CHANGED`.</td>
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
<tr id="parameter-planId">
    <td><CopyableCode code="planId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor plan.</td>
</tr>
<tr id="parameter-plan_id">
    <td><CopyableCode code="plan_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor plan. (wire: planId)</td>
</tr>
<tr id="parameter-serviceId">
    <td><CopyableCode code="serviceId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickHouse service.</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickHouse service. (wire: serviceId)</td>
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's finalization: its status, which actions are available, and the SQL that applies the schema change and cleans up the sandbox table.

```sql
SELECT
plan_id,
apply_sql,
availability,
candidate_sandbox_table,
cleanup_sql,
materialization,
materialize_sql,
mode,
source_table,
status
FROM clickhouse.services.schema_advisor_finalizations
WHERE service_id = '{{ service_id }}' -- required
AND plan_id = '{{ plan_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="update_status"
    values={[
        { label: 'update_status', value: 'update_status' }
    ]}
>
<TabItem value="update_status">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Runs a finalization command on the plan and returns the finalization resource. `apply` swaps the sandbox table into place for a cutover plan, or makes the schema change for an in-place plan. On a cutover plan that is already `applied`, `apply` swaps the tables back and the status returns to `not_applied`. `materialize` rewrites existing rows for an in-place plan once it is `applied`; track progress in `materialization`. `cleanup` drops the sandbox table once the change is live. Send `expectedSql` with the command's SQL from the latest `GET` finalization response (`applySql`, `materializeSql` or `cleanupSql`); if it changed since then, the request fails with `FINALIZATION_SQL_CHANGED`.

```sql
EXEC clickhouse.services.schema_advisor_finalizations.update_status 
@serviceId='{{ serviceId }}' --required, 
@planId='{{ planId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"command": "{{ command }}", 
"expectedSql": "{{ expectedSql }}"
}'
;
```
</TabItem>
</Tabs>
