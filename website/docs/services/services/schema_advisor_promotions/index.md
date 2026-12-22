--- 
title: schema_advisor_promotions
hide_title: false
hide_table_of_contents: false
keywords:
  - schema_advisor_promotions
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schema_advisor_promotions resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schema_advisor_promotions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schema_advisor_promotions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.schema_advisor_promotions" /></td></tr>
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

Schema Advisor promotion.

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
    <td><CopyableCode code="bypassed_benchmark" /></td>
    <td><code>boolean</code></td>
    <td>True when the run started without a completed benchmark. (wire: bypassedBenchmark)</td>
</tr>
<tr>
    <td><CopyableCode code="candidate_source" /></td>
    <td><code>string</code></td>
    <td>`benchmark` when the run reuses the benchmark's candidate table, `promotion` when it creates one. Null until the run has prepared the table. One of `benchmark`, `promotion`. (example: benchmark) (wire: candidateSource)</td>
</tr>
<tr>
    <td><CopyableCode code="completed_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the promotion run finished. (example: 2026-12-07T21:20:00Z) (wire: completedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the promotion run was created. (example: 2026-12-07T21:16:00Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="error_code" /></td>
    <td><code>string</code></td>
    <td>Machine-readable reason for `errorMessage`. Null when the run has not failed. One of `COPY_FAILED`, `VERIFICATION_FAILED`, `PROMOTION_CANCELLED`, `PLAN_NOT_FOUND`, `DEPLOYMENT_NOT_SUPPORTED`, `SOURCE_TABLE_NOT_FOUND`, `SOURCE_SCHEMA_CHANGED`, `SOURCE_TABLE_TOO_LARGE`, `SOURCE_HAS_PENDING_DELETES`, `SANDBOX_UNAVAILABLE`, `BENCHMARK_CANDIDATE_UNAVAILABLE`, `CANDIDATE_DDL_MISMATCH`, `CANDIDATE_COLUMN_MISMATCH`, `TYPE_CONVERSION_FAILED`, `DEPENDENT_MV_INCOMPATIBLE`, `INTERNAL_ERROR`. (example: COPY_FAILED) (wire: errorCode)</td>
</tr>
<tr>
    <td><CopyableCode code="error_message" /></td>
    <td><code>string</code></td>
    <td>Why the run failed or was cancelled. Null while the run is active or after it completes. (wire: errorMessage)</td>
</tr>
<tr>
    <td><CopyableCode code="rows_copied" /></td>
    <td><code>string</code></td>
    <td>Rows the copy read from the source table, as a string because counts can exceed 2^53. (wire: rowsCopied)</td>
</tr>
<tr>
    <td><CopyableCode code="started_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the promotion run started. (example: 2026-12-07T21:16:05Z) (wire: startedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Run status. `completed` means the new table holds the copied data and is ready to exchange. One of `queued`, `preparing_candidate`, `truncating`, `copying`, `verifying`, `completed`, `failed`, `cancelled`. (example: queued)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the promotion run last changed. (example: 2026-12-07T21:20:00Z) (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="verification" /></td>
    <td><code>object</code></td>
    <td>How the run checks the new table, and the outcome.</td>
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
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's promotion run.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-plan_id"><code>plan_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts copying the source table into a new table with the planned schema. A benchmark is not required. Poll `GET …/promotion` until the run is `completed`, then apply finalization to exchange the tables. Only cutover plans are promoted; apply in-place plans with finalization directly.</td>
</tr>
<tr>
    <td><a href="#update_status"><CopyableCode code="update_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-planId"><code>planId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-command"><code>command</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Cancels a running promotion. The run turns `cancelled` asynchronously, so the response can still show it running. A run that already failed or was cancelled is returned unchanged. The new table is kept; start the promotion again, or dismiss the plan in the console to drop it.</td>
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's promotion run.

```sql
SELECT
plan_id,
bypassed_benchmark,
candidate_source,
completed_at,
created_at,
error_code,
error_message,
rows_copied,
started_at,
status,
updated_at,
verification
FROM clickhouse.services.schema_advisor_promotions
WHERE service_id = '{{ service_id }}' -- required
AND plan_id = '{{ plan_id }}' -- required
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts copying the source table into a new table with the planned schema. A benchmark is not required. Poll `GET …/promotion` until the run is `completed`, then apply finalization to exchange the tables. Only cutover plans are promoted; apply in-place plans with finalization directly.

```sql
INSERT INTO clickhouse.services.schema_advisor_promotions (
candidate,
verification,
service_id,
plan_id,
organization_id
)
SELECT 
'{{ candidate }}',
'{{ verification }}',
'{{ service_id }}',
'{{ plan_id }}',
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
- name: schema_advisor_promotions
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the schema_advisor_promotions resource.
    - name: plan_id
      value: "{{ plan_id }}"
      description: Required parameter for the schema_advisor_promotions resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the schema_advisor_promotions resource.
    - name: candidate
      value: "{{ candidate }}"
      description: |
        \`auto\` reuses the benchmark candidate table when it still matches the plan, else creates one. \`reuseBenchmark\` fails instead of creating one; \`create\` always recreates it. One of \`auto\`, \`reuseBenchmark\`, \`create\`.
    - name: verification
      value: "{{ verification }}"
      description: |
        \`rowCount\` compares the candidate row count with the rows copied. \`checksum\` also compares a checksum of every copied row with the source; it scans both tables. One of \`rowCount\`, \`checksum\`.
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Cancels a running promotion. The run turns `cancelled` asynchronously, so the response can still show it running. A run that already failed or was cancelled is returned unchanged. The new table is kept; start the promotion again, or dismiss the plan in the console to drop it.

```sql
EXEC clickhouse.services.schema_advisor_promotions.update_status 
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
