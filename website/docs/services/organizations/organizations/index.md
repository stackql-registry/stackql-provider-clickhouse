--- 
title: organizations
hide_title: false
hide_table_of_contents: false
keywords:
  - organizations
  - organizations
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the organizations resource in the clickhouse organizations service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>organizations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="organizations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.organizations.organizations" /></td></tr>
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
    <td>Unique organization ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the organization.</td>
</tr>
<tr>
    <td><CopyableCode code="ai_data_use_for_product_improvement_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only. (wire: aiDataUseForProductImprovementEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="byoc_config" /></td>
    <td><code>array</code></td>
    <td>BYOC configuration for the organization (wire: byocConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>The timestamp the organization was created. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="enable_core_dumps" /></td>
    <td><code>boolean</code></td>
    <td>Whether crash reports (core dumps) collection is enabled by default for new services in the organization. Each service can still turn crash reports on or off. (wire: enableCoreDumps)</td>
</tr>
<tr>
    <td><CopyableCode code="hipaa_contract_status" /></td>
    <td><code>string</code></td>
    <td>Status of the organization's HIPAA business associate agreement. Current values: 'not_requested', 'in_progress', 'signed'. New values may be added over time. Creating a service with `complianceType` `hipaa` requires `signed`. Read-only. (example: signed) (wire: hipaaContractStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="is_hipaa_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether the organization has a signed HIPAA business associate agreement. Creating a service with `complianceType` `hipaa` requires it, along with the Enterprise tier and a region that supports HIPAA. (wire: isHipaaEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="is_pci_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether PCI compliance is turned on for the organization. Creating a service with `complianceType` `pci` requires it, along with the Enterprise tier and a region that supports PCI. (wire: isPciEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="knowledge_based_ai_support_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only. (wire: knowledgeBasedAiSupportEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="private_endpoints" /></td>
    <td><code>array</code></td>
    <td>List of private endpoints for organization (wire: privateEndpoints)</td>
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
    <td>Unique organization ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the organization.</td>
</tr>
<tr>
    <td><CopyableCode code="ai_data_use_for_product_improvement_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether the organization's settings allow AI inputs, outputs and related metadata to be used for product improvement and support. Read-only. (wire: aiDataUseForProductImprovementEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="byoc_config" /></td>
    <td><code>array</code></td>
    <td>BYOC configuration for the organization (wire: byocConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="capabilities" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>The timestamp the organization was created. ISO-8601. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="enable_core_dumps" /></td>
    <td><code>boolean</code></td>
    <td>Whether crash reports (core dumps) collection is enabled by default for new services in the organization. Each service can still turn crash reports on or off. (wire: enableCoreDumps)</td>
</tr>
<tr>
    <td><CopyableCode code="hipaa_contract_status" /></td>
    <td><code>string</code></td>
    <td>Status of the organization's HIPAA business associate agreement. Current values: 'not_requested', 'in_progress', 'signed'. New values may be added over time. Creating a service with `complianceType` `hipaa` requires `signed`. Read-only. (example: signed) (wire: hipaaContractStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="is_hipaa_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether the organization has a signed HIPAA business associate agreement. Creating a service with `complianceType` `hipaa` requires it, along with the Enterprise tier and a region that supports HIPAA. (wire: isHipaaEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="is_pci_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether PCI compliance is turned on for the organization. Creating a service with `complianceType` `pci` requires it, along with the Enterprise tier and a region that supports PCI. (wire: isPciEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="knowledge_based_ai_support_enabled" /></td>
    <td><code>boolean</code></td>
    <td>Whether knowledge-based AI support, which answers support questions with an AI model trained on public documentation, is turned on in the organization's settings. Read-only. (wire: knowledgeBasedAiSupportEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="private_endpoints" /></td>
    <td><code>array</code></td>
    <td>List of private endpoints for organization (wire: privateEndpoints)</td>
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
    <td><a href="#parameter-organizationId"><code>organizationId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns details of a single organization. In order to get the details, the auth key must belong to the organization.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>Returns the organizations available to the caller, oldest first. An API key resolves to the single organization it belongs to; a user token returns every organization the user is a member of. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizationId"><code>organizationId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Updates organization fields. Requires ADMIN auth key role.</td>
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
<tr id="parameter-organizationId">
    <td><CopyableCode code="organizationId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the organization to update.</td>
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

Returns details of a single organization. In order to get the details, the auth key must belong to the organization.

```sql
SELECT
id,
name,
ai_data_use_for_product_improvement_enabled,
byoc_config,
capabilities,
created_at,
enable_core_dumps,
hipaa_contract_status,
is_hipaa_enabled,
is_pci_enabled,
knowledge_based_ai_support_enabled,
private_endpoints
FROM clickhouse.organizations.organizations
WHERE organizationId = '{{ organizationId }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

Returns the organizations available to the caller, oldest first. An API key resolves to the single organization it belongs to; a user token returns every organization the user is a member of. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.

```sql
SELECT
id,
name,
ai_data_use_for_product_improvement_enabled,
byoc_config,
capabilities,
created_at,
enable_core_dumps,
hipaa_contract_status,
is_hipaa_enabled,
is_pci_enabled,
knowledge_based_ai_support_enabled,
private_endpoints
FROM clickhouse.organizations.organizations
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
;
```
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

Updates organization fields. Requires ADMIN auth key role.

```sql
UPDATE clickhouse.organizations.organizations
SET 
name = '{{ name }}',
private_endpoints = '{{ private_endpoints }}',
enable_core_dumps = {{ enable_core_dumps }},
is_pci_enabled = {{ is_pci_enabled }}
WHERE 
organizationId = '{{ organizationId }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
RETURNING
request_id,
result,
status;
```
</TabItem>
</Tabs>
