--- 
title: byoc_infrastructures
hide_title: false
hide_table_of_contents: false
keywords:
  - byoc_infrastructures
  - organizations
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the byoc_infrastructures resource in the clickhouse organizations service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>byoc_infrastructures</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="byoc_infrastructures" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.organizations.byoc_infrastructures" /></td></tr>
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
    <td>Unique identifier of the BYOC infrastructure</td>
</tr>
<tr>
    <td><CopyableCode code="account_id" /></td>
    <td><code>string</code></td>
    <td>Cloud account ID the BYOC infrastructure is bound to: AWS account ID, GCP project ID, or Azure subscription ID (example: 123456789012) (wire: accountId)</td>
</tr>
<tr>
    <td><CopyableCode code="byo_vpc_id" /></td>
    <td><code>string</code></td>
    <td>Customer VPC ID or network name (BYO-VPC only) (example: vpc-0abc1234def567890) (wire: byoVpcId)</td>
</tr>
<tr>
    <td><CopyableCode code="byo_vpc_shared_vpc_host_project_id" /></td>
    <td><code>string</code></td>
    <td>Shared VPC host project owning the VPC and subnet (GCP BYO-VPC only). Absent when the VPC lives in the service project (wire: byoVpcSharedVpcHostProjectId)</td>
</tr>
<tr>
    <td><CopyableCode code="gcp_psc_subnet_id" /></td>
    <td><code>string</code></td>
    <td>Customer-provided Private Service Connect NAT subnet name configured for private link (GCP BYO-VPC only) (wire: gcpPscSubnetId)</td>
</tr>
<tr>
    <td><CopyableCode code="region_id" /></td>
    <td><code>string</code></td>
    <td>Region the BYOC infrastructure is located in (ap-northeast-1, ap-northeast-2, ap-south-1, ap-southeast-1, ap-southeast-2, ca-central-1, eu-central-1, eu-west-1, eu-west-2, il-central-1, us-east-1, us-east-2, us-west-2, us-east1, us-central1, europe-west2, europe-west4, asia-southeast1, asia-northeast1, eastus, eastus2, westus3, germanywestcentral, centralus) (wire: regionId)</td>
</tr>
<tr>
    <td><CopyableCode code="display_name" /></td>
    <td><code>string</code></td>
    <td>Human readable name for infrastructure (wire: displayName)</td>
</tr>
<tr>
    <td><CopyableCode code="access_model" /></td>
    <td><code>string</code></td>
    <td>Access model of the infrastructure: `standard` or `restricted`. With `restricted`, private link, load balancer and VPC fields are false or absent (example: standard) (wire: accessModel)</td>
</tr>
<tr>
    <td><CopyableCode code="byo_vpc_pod_cidr_range_names" /></td>
    <td><code>array</code></td>
    <td>Secondary IP range names pinned for pod IPs (GCP BYO-VPC only). Absent when all secondary ranges are used (wire: byoVpcPodCidrRangeNames)</td>
</tr>
<tr>
    <td><CopyableCode code="byo_vpc_private_subnet_ids" /></td>
    <td><code>array</code></td>
    <td>Customer private subnet IDs or names (BYO-VPC only; exactly one entry on GCP) (wire: byoVpcPrivateSubnetIds)</td>
</tr>
<tr>
    <td><CopyableCode code="cloud_provider" /></td>
    <td><code>string</code></td>
    <td>Cloud provider of the region (gcp, aws, azure) (wire: cloudProvider)</td>
</tr>
<tr>
    <td><CopyableCode code="connector" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enable_private_link" /></td>
    <td><code>boolean</code></td>
    <td>Whether private link connectivity is enabled on the infrastructure (wire: enablePrivateLink)</td>
</tr>
<tr>
    <td><CopyableCode code="enable_private_load_balancer" /></td>
    <td><code>boolean</code></td>
    <td>Whether the private load balancer is enabled on the infrastructure (wire: enablePrivateLoadBalancer)</td>
</tr>
<tr>
    <td><CopyableCode code="enable_public_load_balancer" /></td>
    <td><code>boolean</code></td>
    <td>Whether the public load balancer is enabled on the infrastructure (wire: enablePublicLoadBalancer)</td>
</tr>
<tr>
    <td><CopyableCode code="is_byo_vpc" /></td>
    <td><code>boolean</code></td>
    <td>True when the infrastructure runs in a customer-provided VPC (BYO-VPC) instead of a ClickHouse-managed one (wire: isByoVpc)</td>
</tr>
<tr>
    <td><CopyableCode code="restricted_facts" /></td>
    <td><code>object</code></td>
    <td> (wire: restrictedFacts)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of the infrastructure. Current values: 'infra-provisioning', 'infra-terminated', 'infra-terminating', 'infra-ready', 'infra-degraded', 'infra-upgrading', 'infra-awaiting-connector'. New states may be added; treat an unknown state as not ready (example: infra-ready)</td>
</tr>
<tr>
    <td><CopyableCode code="vpc_availability_zone_list" /></td>
    <td><code>array</code></td>
    <td>Availability zones the infrastructure spans (wire: vpcAvailabilityZoneList)</td>
</tr>
<tr>
    <td><CopyableCode code="vpc_cidr_range" /></td>
    <td><code>string</code></td>
    <td>CIDR range of the ClickHouse-managed VPC. Absent for BYO-VPC infrastructures (example: 10.0.0.0/16) (wire: vpcCidrRange)</td>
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
    <td><a href="#parameter-byoc_infrastructure_id"><code>byoc_infrastructure_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-region_id"><code>region_id</code></a>, <a href="#parameter-account_id"><code>account_id</code></a></td>
    <td></td>
    <td>Create a new BYOC Infrastructure in the organization. Returns the configuration of the newly created infrastructure</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-byoc_infrastructure_id"><code>byoc_infrastructure_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Update configuration of the BYOC infrastructure: rename it, toggle private link and load balancers, or replace its tags. The request is validated as a whole before anything is applied. If applying a field then fails in the data plane, client errors name the fields already applied, while internal errors return a generic message; retrying the same request is safe either way and converges the infrastructure to the requested state. Returns the modified infrastructure</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-byoc_infrastructure_id"><code>byoc_infrastructure_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Removes a BYOC Infrastructure from the organization</td>
</tr>
<tr>
    <td><a href="#validate"><CopyableCode code="validate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-regionId"><code>regionId</code></a>, <a href="#parameter-accountId"><code>accountId</code></a></td>
    <td></td>
    <td>**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Preflight-validates that a cloud account is ready for BYOC infrastructure creation: simulates the cloud permissions ClickHouse needs (and, for BYO-VPC, checks the provided network resources) without creating anything. For restricted access, where ClickHouse holds no role in the account, it instead checks that the registration facts fit the account and region; malformed facts are still rejected with a 400. Takes the same parameters as infrastructure creation, so a payload that passes validation will not be rejected by create for the same inputs.</td>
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
<tr id="parameter-byoc_infrastructure_id">
    <td><CopyableCode code="byoc_infrastructure_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested BYOC Infrastructure (wire: byocInfrastructureId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.

```sql
SELECT
id,
account_id,
byo_vpc_id,
byo_vpc_shared_vpc_host_project_id,
gcp_psc_subnet_id,
region_id,
display_name,
access_model,
byo_vpc_pod_cidr_range_names,
byo_vpc_private_subnet_ids,
cloud_provider,
connector,
enable_private_link,
enable_private_load_balancer,
enable_public_load_balancer,
is_byo_vpc,
restricted_facts,
state,
vpc_availability_zone_list,
vpc_cidr_range
FROM clickhouse.organizations.byoc_infrastructures
WHERE byoc_infrastructure_id = '{{ byoc_infrastructure_id }}' -- required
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

Create a new BYOC Infrastructure in the organization. Returns the configuration of the newly created infrastructure

```sql
INSERT INTO clickhouse.organizations.byoc_infrastructures (
region_id,
account_id,
availability_zone_suffixes,
vpc_cidr_range,
external_id,
tenant_id,
service_principal_client_id,
vpc_id,
private_subnet_ids,
public_subnet_ids,
gcp_pod_cidr_range_names,
gcp_shared_vpc_host_project_id,
tags,
access_model,
restricted_facts,
display_name,
organization_id
)
SELECT 
'{{ region_id }}' /* required */,
'{{ account_id }}' /* required */,
'{{ availability_zone_suffixes }}',
'{{ vpc_cidr_range }}',
'{{ external_id }}',
'{{ tenant_id }}',
'{{ service_principal_client_id }}',
'{{ vpc_id }}',
'{{ private_subnet_ids }}',
'{{ public_subnet_ids }}',
'{{ gcp_pod_cidr_range_names }}',
'{{ gcp_shared_vpc_host_project_id }}',
'{{ tags }}',
'{{ access_model }}',
'{{ restricted_facts }}',
'{{ display_name }}',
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
- name: byoc_infrastructures
  props:
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the byoc_infrastructures resource.
    - name: region_id
      value: "{{ region_id }}"
      description: |
        Region in which the BYOC infrastructure will be located
      valid_values: ['ap-northeast-1', 'ap-northeast-2', 'ap-south-1', 'ap-southeast-1', 'ap-southeast-2', 'ca-central-1', 'eu-central-1', 'eu-west-1', 'eu-west-2', 'il-central-1', 'us-east-1', 'us-east-2', 'us-west-2', 'us-east1', 'us-central1', 'europe-west2', 'europe-west4', 'asia-southeast1', 'asia-northeast1', 'eastus', 'eastus2', 'westus3', 'germanywestcentral', 'centralus']
    - name: account_id
      value: "{{ account_id }}"
      description: |
        Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID
    - name: availability_zone_suffixes
      value:
        - "{{ availability_zone_suffixes }}"
      description: |
        List of availability zone suffixes
    - name: vpc_cidr_range
      value: "{{ vpc_cidr_range }}"
      description: |
        CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (\`vpcId\`, \`privateSubnetIds\`, \`publicSubnetIds\`)
    - name: external_id
      value: "{{ external_id }}"
      description: |
        AWS only: ExternalID baked into the ClickHouse management role trust policy in your account
    - name: tenant_id
      value: "{{ tenant_id }}"
      description: |
        Azure only (required for Azure regions): Entra tenant ID of the subscription
    - name: service_principal_client_id
      value: "{{ service_principal_client_id }}"
      description: |
        Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure
    - name: vpc_id
      value: "{{ vpc_id }}"
      description: |
        BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires \`privateSubnetIds\`
    - name: private_subnet_ids
      value:
        - "{{ private_subnet_ids }}"
      description: |
        BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)
    - name: public_subnet_ids
      value:
        - "{{ public_subnet_ids }}"
      description: |
        AWS BYO-VPC only: public subnet IDs (at most 6 entries)
    - name: gcp_pod_cidr_range_names
      value:
        - "{{ gcp_pod_cidr_range_names }}"
      description: |
        GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used
    - name: gcp_shared_vpc_host_project_id
      value: "{{ gcp_shared_vpc_host_project_id }}"
      description: |
        GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from \`accountId\`
    - name: tags
      value: "{{ tags }}"
    - name: access_model
      value: "{{ access_model }}"
      description: |
        How ClickHouse reaches the infrastructure. \`standard\` (default) provisions it through a management role in your account; \`restricted\` registers a cluster you own, reached only through the connector you install. \`restricted\` is AWS only and requires \`restrictedFacts\`
    - name: restricted_facts
      value:
        clusterName: "{{ clusterName }}"
        platformNodeGroup: "{{ platformNodeGroup }}"
        availabilityZones:
          - "{{ availabilityZones }}"
        namespacePrefix: "{{ namespacePrefix }}"
        executorRoleArn: "{{ executorRoleArn }}"
        nodeRoleArns:
          - "{{ nodeRoleArns }}"
        imageMode: "{{ imageMode }}"
        imageRegistry: "{{ imageRegistry }}"
        dataBucket: "{{ dataBucket }}"
        backupBucket: "{{ backupBucket }}"
        storageRoleArn: "{{ storageRoleArn }}"
        scraperEndpoint: "{{ scraperEndpoint }}"
        enableMonitoring: {{ enableMonitoring }}
        enableAutoscaler: {{ enableAutoscaler }}
    - name: display_name
      value: "{{ display_name }}"
      description: |
        Human readable name for infrastructure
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

Update configuration of the BYOC infrastructure: rename it, toggle private link and load balancers, or replace its tags. The request is validated as a whole before anything is applied. If applying a field then fails in the data plane, client errors name the fields already applied, while internal errors return a generic message; retrying the same request is safe either way and converges the infrastructure to the requested state. Returns the modified infrastructure

```sql
UPDATE clickhouse.organizations.byoc_infrastructures
SET 
display_name = '{{ display_name }}',
enable_private_link = {{ enable_private_link }},
gcp_psc_subnet_id = '{{ gcp_psc_subnet_id }}',
enable_private_load_balancer = {{ enable_private_load_balancer }},
enable_public_load_balancer = {{ enable_public_load_balancer }},
tags = '{{ tags }}'
WHERE 
byoc_infrastructure_id = '{{ byoc_infrastructure_id }}' --required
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

Removes a BYOC Infrastructure from the organization

```sql
DELETE FROM clickhouse.organizations.byoc_infrastructures
WHERE byoc_infrastructure_id = '{{ byoc_infrastructure_id }}' --required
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

**Disclaimer:** This beta endpoint is evolving; the API contract may change. &lt;br /&gt;&lt;br /&gt; Preflight-validates that a cloud account is ready for BYOC infrastructure creation: simulates the cloud permissions ClickHouse needs (and, for BYO-VPC, checks the provided network resources) without creating anything. For restricted access, where ClickHouse holds no role in the account, it instead checks that the registration facts fit the account and region; malformed facts are still rejected with a 400. Takes the same parameters as infrastructure creation, so a payload that passes validation will not be rejected by create for the same inputs.

```sql
EXEC clickhouse.organizations.byoc_infrastructures.validate 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"regionId": "{{ regionId }}", 
"accountId": "{{ accountId }}", 
"availabilityZoneSuffixes": "{{ availabilityZoneSuffixes }}", 
"vpcCidrRange": "{{ vpcCidrRange }}", 
"externalId": "{{ externalId }}", 
"tenantId": "{{ tenantId }}", 
"servicePrincipalClientId": "{{ servicePrincipalClientId }}", 
"vpcId": "{{ vpcId }}", 
"privateSubnetIds": "{{ privateSubnetIds }}", 
"publicSubnetIds": "{{ publicSubnetIds }}", 
"gcpPodCidrRangeNames": "{{ gcpPodCidrRangeNames }}", 
"gcpSharedVpcHostProjectId": "{{ gcpSharedVpcHostProjectId }}", 
"tags": "{{ tags }}", 
"accessModel": "{{ accessModel }}", 
"restrictedFacts": "{{ restrictedFacts }}"
}'
;
```
</TabItem>
</Tabs>
