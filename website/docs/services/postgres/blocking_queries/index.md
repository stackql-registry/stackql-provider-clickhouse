--- 
title: blocking_queries
hide_title: false
hide_table_of_contents: false
keywords:
  - blocking_queries
  - postgres
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the blocking_queries resource in the clickhouse postgres service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>blocking_queries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="blocking_queries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.postgres.blocking_queries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="blocked_query_id" /></td>
    <td><code>string</code></td>
    <td>Query ID of the waiting statement, as in slow query patterns. Empty when Postgres had none yet; the group is then a single waiting session. (wire: blockedQueryId)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_query_id" /></td>
    <td><code>string</code></td>
    <td>Query ID of the blocking statement. Empty when the blocker had none; the group is then a single blocking session. (wire: blockingQueryId)</td>
</tr>
<tr>
    <td><CopyableCode code="blocked_apps" /></td>
    <td><code>array</code></td>
    <td>Non-empty `application_name` values of the waiting sessions (up to 10). (wire: blockedApps)</td>
</tr>
<tr>
    <td><CopyableCode code="blocked_mode" /></td>
    <td><code>string</code></td>
    <td>Lock mode requested by the waiting session at the latest sample (for example, ShareLock). (example: ShareLock) (wire: blockedMode)</td>
</tr>
<tr>
    <td><CopyableCode code="blocked_pids" /></td>
    <td><code>array</code></td>
    <td>Process IDs of the waiting sessions, most recently seen first (up to 10). (wire: blockedPids)</td>
</tr>
<tr>
    <td><CopyableCode code="blocked_query" /></td>
    <td><code>string</code></td>
    <td>Normalized text of the waiting statement from Query Insights. Empty when no text is available. (wire: blockedQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="blocked_users" /></td>
    <td><code>array</code></td>
    <td>Database users of the waiting sessions (up to 10). (wire: blockedUsers)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_apps" /></td>
    <td><code>array</code></td>
    <td>Non-empty `application_name` values of the blocking sessions (up to 10). (wire: blockingApps)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_database" /></td>
    <td><code>string</code></td>
    <td>Database of the blocking session. Empty for a prepared transaction. (wire: blockingDatabase)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_internal" /></td>
    <td><code>boolean</code></td>
    <td>True when the blocker is a session the service uses internally, for example for monitoring or replication. Its query text is not returned. (wire: blockingInternal)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_pids" /></td>
    <td><code>array</code></td>
    <td>Process IDs of the blocking sessions, most recently seen first (up to 10). A prepared transaction reports 0. (wire: blockingPids)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_prepared" /></td>
    <td><code>boolean</code></td>
    <td>True when the blocker is a prepared transaction, which has no session. (wire: blockingPrepared)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_query" /></td>
    <td><code>string</code></td>
    <td>Normalized text of the blocking statement from Query Insights. Empty when no text is available. (wire: blockingQuery)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_seen_waiting" /></td>
    <td><code>boolean</code></td>
    <td>True when the blocker was itself waiting on a lock in at least one sample. (wire: blockingSeenWaiting)</td>
</tr>
<tr>
    <td><CopyableCode code="blocking_users" /></td>
    <td><code>array</code></td>
    <td>Database users of the blocking sessions (up to 10). (wire: blockingUsers)</td>
</tr>
<tr>
    <td><CopyableCode code="database" /></td>
    <td><code>string</code></td>
    <td>Database of the waiting sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="last_seen" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time of the latest sample (RFC 3339). (example: 2026-04-22T14:06:00Z) (wire: lastSeen)</td>
</tr>
<tr>
    <td><CopyableCode code="latest_blocking_backend_type" /></td>
    <td><code>string</code></td>
    <td>Postgres backend type of the blocker at the latest sample (for example, client backend, autovacuum worker). (example: client backend) (wire: latestBlockingBackendType)</td>
</tr>
<tr>
    <td><CopyableCode code="latest_blocking_state" /></td>
    <td><code>string</code></td>
    <td>State of the blocking session at the latest sample (for example, active, idle in transaction). (example: idle in transaction) (wire: latestBlockingState)</td>
</tr>
<tr>
    <td><CopyableCode code="latest_blocking_xact_seconds" /></td>
    <td><code>number</code></td>
    <td>Age of the blocking transaction at the latest sample, in seconds. `null` when not reported, as for a prepared transaction. (wire: latestBlockingXactSeconds)</td>
</tr>
<tr>
    <td><CopyableCode code="lock_type" /></td>
    <td><code>string</code></td>
    <td>Postgres lock type waited on at the latest sample (for example, relation, tuple, transactionid, advisory). (example: transactionid) (wire: lockType)</td>
</tr>
<tr>
    <td><CopyableCode code="longest_wait_seconds" /></td>
    <td><code>number</code></td>
    <td>Longest observed wait of a waiting session, in seconds. `null` when no sample reported how long the session had waited. (wire: longestWaitSeconds)</td>
</tr>
<tr>
    <td><CopyableCode code="samples" /></td>
    <td><code>integer</code></td>
    <td>Number of samples in which the group was seen.</td>
</tr>
<tr>
    <td><CopyableCode code="sessions" /></td>
    <td><code>integer</code></td>
    <td>Number of distinct waiting sessions in the group.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-from_date"><code>from_date</code></a>, <a href="#parameter-to_date"><code>to_date</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-db_name"><code>db_name</code></a>, <a href="#parameter-db_user"><code>db_user</code></a>, <a href="#parameter-app"><code>app</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-offset"><code>offset</code></a></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns which queries waited on locks held by other queries on a Postgres service during the given time window. Each item groups one waiting query with one direct blocker, most-sampled first. Groups come only from periods when blocking query collection was on for the service; turn it on in the console. Results are paginated with `limit`/`offset` and include `totalCount`. The time range must not exceed 31 days, and `to_date` must be after `from_date`.</td>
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
<tr id="parameter-from_date">
    <td><CopyableCode code="from_date" /></td>
    <td><code>string (date-time)</code></td>
    <td>Inclusive start of the time window (RFC 3339 date-time).</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-postgres_id">
    <td><CopyableCode code="postgres_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested Postgres service. (wire: postgresId)</td>
</tr>
<tr id="parameter-to_date">
    <td><CopyableCode code="to_date" /></td>
    <td><code>string (date-time)</code></td>
    <td>Inclusive end of the time window (RFC 3339 date-time).</td>
</tr>
<tr id="parameter-app">
    <td><CopyableCode code="app" /></td>
    <td><code>string</code></td>
    <td>Filter to groups whose waiting sessions had this `application_name`. An empty value matches sessions with no application name.</td>
</tr>
<tr id="parameter-db_name">
    <td><CopyableCode code="db_name" /></td>
    <td><code>string</code></td>
    <td>Filter to groups whose waiting sessions used this database.</td>
</tr>
<tr id="parameter-db_user">
    <td><CopyableCode code="db_user" /></td>
    <td><code>string</code></td>
    <td>Filter to groups whose waiting sessions ran as this database user.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns which queries waited on locks held by other queries on a Postgres service during the given time window. Each item groups one waiting query with one direct blocker, most-sampled first. Groups come only from periods when blocking query collection was on for the service; turn it on in the console. Results are paginated with `limit`/`offset` and include `totalCount`. The time range must not exceed 31 days, and `to_date` must be after `from_date`.

```sql
SELECT
blocked_query_id,
blocking_query_id,
blocked_apps,
blocked_mode,
blocked_pids,
blocked_query,
blocked_users,
blocking_apps,
blocking_database,
blocking_internal,
blocking_pids,
blocking_prepared,
blocking_query,
blocking_seen_waiting,
blocking_users,
database,
last_seen,
latest_blocking_backend_type,
latest_blocking_state,
latest_blocking_xact_seconds,
lock_type,
longest_wait_seconds,
samples,
sessions
FROM clickhouse.postgres.blocking_queries
WHERE postgres_id = '{{ postgres_id }}' -- required
AND from_date = '{{ from_date }}' -- required
AND to_date = '{{ to_date }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND db_name = '{{ db_name }}'
AND db_user = '{{ db_user }}'
AND app = '{{ app }}'
AND limit = '{{ limit }}'
AND offset = '{{ offset }}'
;
```
</TabItem>
</Tabs>
