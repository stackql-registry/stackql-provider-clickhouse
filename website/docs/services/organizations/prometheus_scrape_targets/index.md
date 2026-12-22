--- 
title: prometheus_scrape_targets
hide_title: false
hide_table_of_contents: false
keywords:
  - prometheus_scrape_targets
  - organizations
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the prometheus_scrape_targets resource in the clickhouse organizations service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>prometheus_scrape_targets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="prometheus_scrape_targets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.organizations.prometheus_scrape_targets" /></td></tr>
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
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="targets" /></td>
    <td><code>array</code></td>
    <td>Host (and port) of the ClickHouse Cloud API.</td>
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
    <td><a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-filtered_metrics"><code>filtered_metrics</code></a>, <a href="#parameter-service_type"><code>service_type</code></a></td>
    <td>Returns one Prometheus scrape target per service in the organization, in the &#91;HTTP service discovery&#93;(https:​//prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. By default only ClickHouse services are returned; pass `?service_type=postgres` for Managed Postgres services, or `?service_type=all` for both. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.&lt;br /&gt;&lt;br /&gt;Point an &#91;`http_sd_configs`&#93;(https:​//prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.&lt;br /&gt;&lt;br /&gt;Filter targets in `relabel_configs` by `__meta_clickhouse_service_type` (`clickhouse` or `postgres`), `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_&lt;key&gt;`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_&lt;key&gt;` is `true` for every tag, including tags without a value.&lt;br /&gt;&lt;br /&gt;Discovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. Managed Postgres targets ignore `filtered_metrics`. See the &#91;Prometheus integration guide&#93;(https:​//clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.</td>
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
<tr id="parameter-filtered_metrics">
    <td><CopyableCode code="filtered_metrics" /></td>
    <td><code>string (boolean)</code></td>
    <td>Whether discovered targets scrape a filtered list of metrics. Sets the filtered_metrics parameter on each discovered target. Defaults to true.</td>
</tr>
<tr id="parameter-service_type">
    <td><CopyableCode code="service_type" /></td>
    <td><code>string</code></td>
    <td>Which services to return targets for: `clickhouse`, `postgres` (Managed Postgres) or `all`. Defaults to `clickhouse`. (example: postgres)</td>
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

Returns one Prometheus scrape target per service in the organization, in the &#91;HTTP service discovery&#93;(https:​//prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. By default only ClickHouse services are returned; pass `?service_type=postgres` for Managed Postgres services, or `?service_type=all` for both. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.&lt;br /&gt;&lt;br /&gt;Point an &#91;`http_sd_configs`&#93;(https:​//prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.&lt;br /&gt;&lt;br /&gt;Filter targets in `relabel_configs` by `__meta_clickhouse_service_type` (`clickhouse` or `postgres`), `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_&lt;key&gt;`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_&lt;key&gt;` is `true` for every tag, including tags without a value.&lt;br /&gt;&lt;br /&gt;Discovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. Managed Postgres targets ignore `filtered_metrics`. See the &#91;Prometheus integration guide&#93;(https:​//clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.

```sql
SELECT
labels,
targets
FROM clickhouse.organizations.prometheus_scrape_targets
WHERE organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
AND filtered_metrics = '{{ filtered_metrics }}'
AND service_type = '{{ service_type }}'
;
```
</TabItem>
</Tabs>
