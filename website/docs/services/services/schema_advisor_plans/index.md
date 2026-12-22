--- 
title: schema_advisor_plans
hide_title: false
hide_table_of_contents: false
keywords:
  - schema_advisor_plans
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schema_advisor_plans resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schema_advisor_plans</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schema_advisor_plans" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.schema_advisor_plans" /></td></tr>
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

Schema Advisor plan.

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
    <td><CopyableCode code="recommendation_id" /></td>
    <td><code>string</code></td>
    <td>ID of the recommendation the plan was generated from. Null when the plan was generated from a prompt. (wire: recommendationId)</td>
</tr>
<tr>
    <td><CopyableCode code="baseline_sandbox_table" /></td>
    <td><code>object</code></td>
    <td>Sandbox table with the original schema. A benchmark fills it with sample data from the source table. Dismissing the plan or finalization `cleanup` drops it, so it may not exist. Null until the plan is generated. (wire: baselineSandboxTable)</td>
</tr>
<tr>
    <td><CopyableCode code="candidate_sandbox_table" /></td>
    <td><code>object</code></td>
    <td>Sandbox table with the recommended schema. A benchmark fills it with the same sample data, and a promotion fills it with a full copy of the source table. For `cutover` plans, finalization `apply` swaps it with the source table, so afterwards it holds the previous table. Dismissing the plan or finalization `cleanup` drops it, so it may not exist. Null until the plan is generated. (wire: candidateSandboxTable)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When plan generation started. (example: 2026-12-07T21:16:00Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Concise phrase adding one concrete detail beyond the plan title. Null when the plan has none.</td>
</tr>
<tr>
    <td><CopyableCode code="error_code" /></td>
    <td><code>string</code></td>
    <td>Machine-readable reason for `errorMessage`. Null when the plan has no error or the reason has no code. One of `PLAN_NOT_FOUND`, `PLAN_NOT_READY`, `PLAN_NOT_COMPILED`, `PLAN_FINALIZED`, `LEGACY_PLAN_UNSUPPORTED`, `BENCHMARK_NOT_SUPPORTED`, `BENCHMARK_NOT_FOUND`, `BENCHMARK_IN_PROGRESS`, `BENCHMARK_ALREADY_COMPLETED`, `DEPLOYMENT_NOT_SUPPORTED`, `DEPLOYMENT_NOT_FOUND`, `DEPLOYMENT_IN_PROGRESS`, `DEPLOYMENT_ALREADY_COMPLETED`, `PROMOTION_NOT_APPLICABLE`, `PROMOTION_NOT_FOUND`, `PROMOTION_IN_PROGRESS`, `PROMOTION_ALREADY_COMPLETED`, `PROMOTION_STARTED`, `FINALIZATION_SQL_CHANGED`, `MATERIALIZE_NOT_APPLICABLE`, `MATERIALIZATION_IN_PROGRESS`, `PLAN_GENERATION_CANCELLED`, `SOURCE_TABLE_NOT_FOUND`, `SOURCE_SCHEMA_CHANGED`, `SOURCE_TABLE_TOO_LARGE`, `SOURCE_HAS_PENDING_DELETES`, `SANDBOX_UNAVAILABLE`, `CANDIDATE_TABLE_CONFLICT`, `BENCHMARK_CANDIDATE_UNAVAILABLE`, `CANDIDATE_DDL_MISMATCH`, `CANDIDATE_COLUMN_MISMATCH`, `TYPE_CONVERSION_FAILED`, `DEPENDENT_MV_INCOMPATIBLE`, `COPY_FAILED`, `VERIFICATION_FAILED`, `PROMOTION_CANCELLED`, `INTERNAL_ERROR`. (example: PLAN_NOT_FOUND) (wire: errorCode)</td>
</tr>
<tr>
    <td><CopyableCode code="error_message" /></td>
    <td><code>string</code></td>
    <td>Why the plan failed. Null when the plan has no error. (wire: errorMessage)</td>
</tr>
<tr>
    <td><CopyableCode code="original_schema" /></td>
    <td><code>object</code></td>
    <td>Schema of the source table when the plan was generated. Null until the plan is generated. (wire: originalSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="prompt" /></td>
    <td><code>string</code></td>
    <td>The prompt the plan was generated from. Null when the plan was generated from a recommendation.</td>
</tr>
<tr>
    <td><CopyableCode code="recommended_schema" /></td>
    <td><code>object</code></td>
    <td>Recommended schema for the source table. Null until the plan is generated. (wire: recommendedSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="source_table" /></td>
    <td><code>object</code></td>
    <td>Production table whose schema the plan changes. (wire: sourceTable)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Current plan status. One of `planning`, `plan_waiting_for_approval`, `plan_failed`, `ready`, `preparing_benchmark`, `benchmark_ready`, `benchmarking`, `benchmark_complete`, `benchmark_failed`, `deploying`, `deployment_waiting_for_repair`, `deployment_failed`, `promoting`, `promotion_failed`, `ready_for_finalization`, `finalized`, `complete`, `cancelled`, `dismissed`. (example: planning)</td>
</tr>
<tr>
    <td><CopyableCode code="support" /></td>
    <td><code>object</code></td>
    <td>What the plan supports. These capabilities are fixed once the plan is generated. Null until the plan is generated.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Short human-readable name for the schema change. Until the plan is generated, a placeholder naming the source table. Null when the plan has no title.</td>
</tr>
<tr>
    <td><CopyableCode code="unresolved_issues" /></td>
    <td><code>array</code></td>
    <td>Issues the automated review found and the plan still has. While the list is not empty, the plan status is `plan_waiting_for_approval`: read the issues, then approve or dismiss the plan. Null until the plan is generated. (wire: unresolvedIssues)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

Schema Advisor plans.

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
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When plan generation started. (example: 2026-12-07T21:16:00Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="error_code" /></td>
    <td><code>string</code></td>
    <td>Machine-readable reason for `errorMessage`. Null when the plan has no error or the reason has no code. One of `PLAN_NOT_FOUND`, `PLAN_NOT_READY`, `PLAN_NOT_COMPILED`, `PLAN_FINALIZED`, `LEGACY_PLAN_UNSUPPORTED`, `BENCHMARK_NOT_SUPPORTED`, `BENCHMARK_NOT_FOUND`, `BENCHMARK_IN_PROGRESS`, `BENCHMARK_ALREADY_COMPLETED`, `DEPLOYMENT_NOT_SUPPORTED`, `DEPLOYMENT_NOT_FOUND`, `DEPLOYMENT_IN_PROGRESS`, `DEPLOYMENT_ALREADY_COMPLETED`, `PROMOTION_NOT_APPLICABLE`, `PROMOTION_NOT_FOUND`, `PROMOTION_IN_PROGRESS`, `PROMOTION_ALREADY_COMPLETED`, `PROMOTION_STARTED`, `FINALIZATION_SQL_CHANGED`, `MATERIALIZE_NOT_APPLICABLE`, `MATERIALIZATION_IN_PROGRESS`, `PLAN_GENERATION_CANCELLED`, `SOURCE_TABLE_NOT_FOUND`, `SOURCE_SCHEMA_CHANGED`, `SOURCE_TABLE_TOO_LARGE`, `SOURCE_HAS_PENDING_DELETES`, `SANDBOX_UNAVAILABLE`, `CANDIDATE_TABLE_CONFLICT`, `BENCHMARK_CANDIDATE_UNAVAILABLE`, `CANDIDATE_DDL_MISMATCH`, `CANDIDATE_COLUMN_MISMATCH`, `TYPE_CONVERSION_FAILED`, `DEPENDENT_MV_INCOMPATIBLE`, `COPY_FAILED`, `VERIFICATION_FAILED`, `PROMOTION_CANCELLED`, `INTERNAL_ERROR`. (example: PLAN_NOT_FOUND) (wire: errorCode)</td>
</tr>
<tr>
    <td><CopyableCode code="error_message" /></td>
    <td><code>string</code></td>
    <td>Why the plan failed. Null when the plan has no error. (wire: errorMessage)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Current plan status. One of `planning`, `plan_waiting_for_approval`, `plan_failed`, `ready`, `preparing_benchmark`, `benchmark_ready`, `benchmarking`, `benchmark_complete`, `benchmark_failed`, `deploying`, `deployment_waiting_for_repair`, `deployment_failed`, `promoting`, `promotion_failed`, `ready_for_finalization`, `finalized`, `complete`, `cancelled`. (example: planning)</td>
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
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the current plan status and, once generated, the persisted plan. A dismissed plan is returned with `status` `dismissed`.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns Schema Advisor plans for a ClickHouse service, newest first.</td>
</tr>
<tr>
    <td><a href="#create_from_recommendation"><CopyableCode code="create_from_recommendation" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-recommendation_id"><code>recommendation_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous plan generation for an active table recommendation.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-prompt"><code>prompt</code></a>, <a href="#parameter-table"><code>table</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous generation of a reviewed schema optimization plan for a ClickHouse table.</td>
</tr>
<tr>
    <td><a href="#update_status"><CopyableCode code="update_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-planId"><code>planId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-command"><code>command</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; `approve` approves a partial plan after its unresolved issues have been reviewed. `dismiss` hides the plan from the plan list and drops its sandbox tables; dismissing a dismissed plan succeeds. Returns the plan, the same as `GET …/plans/&#123;planId&#125;`.</td>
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
<tr id="parameter-recommendation_id">
    <td><CopyableCode code="recommendation_id" /></td>
    <td><code>string</code></td>
    <td>Id of the table recommendation. (wire: recommendationId)</td>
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
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque cursor from a previous response's `nextCursor`, marking where to resume the list.</td>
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the current plan status and, once generated, the persisted plan. A dismissed plan is returned with `status` `dismissed`.

```sql
SELECT
plan_id,
recommendation_id,
baseline_sandbox_table,
candidate_sandbox_table,
created_at,
description,
error_code,
error_message,
original_schema,
prompt,
recommended_schema,
source_table,
status,
support,
title,
unresolved_issues
FROM clickhouse.services.schema_advisor_plans
WHERE service_id = '{{ service_id }}' -- required
AND plan_id = '{{ plan_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns Schema Advisor plans for a ClickHouse service, newest first.

```sql
SELECT
plan_id,
created_at,
error_code,
error_message,
status
FROM clickhouse.services.schema_advisor_plans
WHERE service_id = '{{ service_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create_from_recommendation"
    values={[
        { label: 'create_from_recommendation', value: 'create_from_recommendation' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_from_recommendation">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous plan generation for an active table recommendation.

```sql
INSERT INTO clickhouse.services.schema_advisor_plans (
service_id,
recommendation_id,
organization_id
)
SELECT 
'{{ service_id }}',
'{{ recommendation_id }}',
'{{ organization_id }}'
RETURNING
request_id,
result,
status
;
```
</TabItem>
<TabItem value="create">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous generation of a reviewed schema optimization plan for a ClickHouse table.

```sql
INSERT INTO clickhouse.services.schema_advisor_plans (
database,
prompt,
table,
service_id,
organization_id
)
SELECT 
'{{ database }}',
'{{ prompt }}' /* required */,
'{{ table }}' /* required */,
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
- name: schema_advisor_plans
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the schema_advisor_plans resource.
    - name: recommendation_id
      value: "{{ recommendation_id }}"
      description: Required parameter for the schema_advisor_plans resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the schema_advisor_plans resource.
    - name: database
      value: "{{ database }}"
      description: |
        Source database. Defaults to \`default\`.
    - name: prompt
      value: "{{ prompt }}"
      description: |
        Natural-language description of the desired optimization.
    - name: table
      value: "{{ table }}"
      description: |
        Source table to optimize.
`}</CodeBlock>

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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; `approve` approves a partial plan after its unresolved issues have been reviewed. `dismiss` hides the plan from the plan list and drops its sandbox tables; dismissing a dismissed plan succeeds. Returns the plan, the same as `GET …/plans/&#123;planId&#125;`.

```sql
EXEC clickhouse.services.schema_advisor_plans.update_status 
@serviceId='{{ serviceId }}' --required, 
@planId='{{ planId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"command": "{{ command }}"
}'
;
```
</TabItem>
</Tabs>
