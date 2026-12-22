--- 
title: schema_advisor_benchmarks
hide_title: false
hide_table_of_contents: false
keywords:
  - schema_advisor_benchmarks
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schema_advisor_benchmarks resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schema_advisor_benchmarks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schema_advisor_benchmarks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.schema_advisor_benchmarks" /></td></tr>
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

Schema Advisor benchmark.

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
    <td><CopyableCode code="benchmark_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor benchmark run. (wire: benchmarkId)</td>
</tr>
<tr>
    <td><CopyableCode code="completed_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the run finished. Null while the run is still active. (example: 2026-12-07T21:20:00Z) (wire: completedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="error_message" /></td>
    <td><code>string</code></td>
    <td>Why the run failed. Null when the run has no error. (wire: errorMessage)</td>
</tr>
<tr>
    <td><CopyableCode code="query_templates" /></td>
    <td><code>array</code></td>
    <td>Replayed query templates. Empty until `status` is `completed`. (wire: queryTemplates)</td>
</tr>
<tr>
    <td><CopyableCode code="started_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the run started. A new start resets it, which tells a client the run it started was replaced. (example: 2026-12-07T21:16:00Z) (wire: startedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Benchmark run status. One of `queued`, `creating_ephemeral_service`, `extracting_workload`, `materializing_data`, `tables_ready`, `running`, `completed`, `failed`, `cancelled`. (example: running)</td>
</tr>
<tr>
    <td><CopyableCode code="summaries" /></td>
    <td><code>array</code></td>
    <td>Per-template comparison of the source and candidate schemas. Empty until `status` is `completed`.</td>
</tr>
<tr>
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>Where the benchmark runs. One of `source` (the source service) or `ephemeral` (a temporary service restored from the latest backup). (example: source)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

Schema Advisor benchmarks.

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
    <td><CopyableCode code="benchmark_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor benchmark run. (wire: benchmarkId)</td>
</tr>
<tr>
    <td><CopyableCode code="completed_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the run finished. Null while the run is still active. (example: 2026-12-07T21:20:00Z) (wire: completedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="error_message" /></td>
    <td><code>string</code></td>
    <td>Why the run failed. Null when the run has no error. (wire: errorMessage)</td>
</tr>
<tr>
    <td><CopyableCode code="started_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>When the run started. A new start resets it, which tells a client the run it started was replaced. (example: 2026-12-07T21:16:00Z) (wire: startedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Benchmark run status. One of `queued`, `creating_ephemeral_service`, `extracting_workload`, `materializing_data`, `tables_ready`, `running`, `completed`, `failed`, `cancelled`. (example: running)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-plan_id"><code>plan_id</code></a>, <a href="#parameter-benchmark_id"><code>benchmark_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the benchmark run and, once the run is `completed`, its impact analysis. Each entry in `summaries` compares one query on the source (`baseline`) and candidate schemas: median latency (`p50Ms`), rows and bytes read (`readRows`, `readBytes`), and whether both returned the same results (`correctness`).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-plan_id"><code>plan_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's benchmarks without their results. Get a benchmark by id for its impact analysis.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-plan_id"><code>plan_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-target"><code>target</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous impact analysis of an approved plan: compares how the most frequent queries perform on a sample of the source table with the original and the recommended schema. Poll `GET benchmark` until `status` is `completed`; the response then includes a summary per query comparing the original (`baseline`) and recommended (`candidate`) schemas. A `failed` or `cancelled` run can be started again; a `completed` one cannot.</td>
</tr>
<tr>
    <td><a href="#update_status"><CopyableCode code="update_status" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-planId"><code>planId</code></a>, <a href="#parameter-benchmarkId"><code>benchmarkId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-command"><code>command</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; `cancel` stops a running benchmark. The run turns `cancelled` asynchronously.</td>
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
<tr id="parameter-benchmarkId">
    <td><CopyableCode code="benchmarkId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor benchmark.</td>
</tr>
<tr id="parameter-benchmark_id">
    <td><CopyableCode code="benchmark_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the Schema Advisor benchmark. (wire: benchmarkId)</td>
</tr>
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the benchmark run and, once the run is `completed`, its impact analysis. Each entry in `summaries` compares one query on the source (`baseline`) and candidate schemas: median latency (`p50Ms`), rows and bytes read (`readRows`, `readBytes`), and whether both returned the same results (`correctness`).

```sql
SELECT
benchmark_id,
completed_at,
error_message,
query_templates,
started_at,
status,
summaries,
target
FROM clickhouse.services.schema_advisor_benchmarks
WHERE service_id = '{{ service_id }}' -- required
AND plan_id = '{{ plan_id }}' -- required
AND benchmark_id = '{{ benchmark_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Returns the plan's benchmarks without their results. Get a benchmark by id for its impact analysis.

```sql
SELECT
benchmark_id,
completed_at,
error_message,
started_at,
status
FROM clickhouse.services.schema_advisor_benchmarks
WHERE service_id = '{{ service_id }}' -- required
AND plan_id = '{{ plan_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Starts asynchronous impact analysis of an approved plan: compares how the most frequent queries perform on a sample of the source table with the original and the recommended schema. Poll `GET benchmark` until `status` is `completed`; the response then includes a summary per query comparing the original (`baseline`) and recommended (`candidate`) schemas. A `failed` or `cancelled` run can be started again; a `completed` one cannot.

```sql
INSERT INTO clickhouse.services.schema_advisor_benchmarks (
target,
service_id,
plan_id,
organization_id
)
SELECT 
'{{ target }}' /* required */,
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
- name: schema_advisor_benchmarks
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the schema_advisor_benchmarks resource.
    - name: plan_id
      value: "{{ plan_id }}"
      description: Required parameter for the schema_advisor_benchmarks resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the schema_advisor_benchmarks resource.
    - name: target
      value: "{{ target }}"
      description: |
        Where to run the benchmark. One of \`source\` (the source service) or \`ephemeral\` (a temporary service restored from the latest backup).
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; `cancel` stops a running benchmark. The run turns `cancelled` asynchronously.

```sql
EXEC clickhouse.services.schema_advisor_benchmarks.update_status 
@serviceId='{{ serviceId }}' --required, 
@planId='{{ planId }}' --required, 
@benchmarkId='{{ benchmarkId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"command": "{{ command }}"
}'
;
```
</TabItem>
</Tabs>
