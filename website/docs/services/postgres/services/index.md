--- 
title: services
hide_title: false
hide_table_of_contents: false
keywords:
  - services
  - postgres
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the services resource in the clickhouse postgres service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>services</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="services" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.postgres.services" /></td></tr>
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
    <td> (title: Unique Postgres service ID, example: f71df78e-ddad-82d0-8dfa-abbec741b82e)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters. (title: Postgres Service Name)</td>
</tr>
<tr>
    <td><CopyableCode code="connection_string" /></td>
    <td><code>string</code></td>
    <td>Connection string to the Postgres service. Embeds the service password, so it is only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional. (wire: connectionString)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td> (example: 2026-03-26T20:51:16.384Z, title: Postgres Service creation timestamp) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="deletion_protection" /></td>
    <td><code>boolean</code></td>
    <td>When true, the service cannot be deleted until deletion protection is turned off. (title: Postgres Service Deletion Protection) (wire: deletionProtection)</td>
</tr>
<tr>
    <td><CopyableCode code="earliest_restore_time" /></td>
    <td><code>string (date-time)</code></td>
    <td>Earliest point in time the service can be restored to with the restore endpoint. ISO-8601. Only present for a primary service once its first backup has completed. (example: 2026-03-19T20:51:16Z) (wire: earliestRestoreTime)</td>
</tr>
<tr>
    <td><CopyableCode code="ha_type" /></td>
    <td><code>string</code></td>
    <td>Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default). (none, async, sync) (wire: haType)</td>
</tr>
<tr>
    <td><CopyableCode code="hostname" /></td>
    <td><code>string</code></td>
    <td>Hostname for the Postgres service</td>
</tr>
<tr>
    <td><CopyableCode code="ip_access_list" /></td>
    <td><code>array</code></td>
    <td>IPv4 access rules shown in the console. IPv6 rules are not included. Returned when reading or configuring access; omitted from other service updates. (wire: ipAccessList)</td>
</tr>
<tr>
    <td><CopyableCode code="is_primary" /></td>
    <td><code>boolean</code></td>
    <td>True if this service is the primary service in the data warehouse (title: Postgres Service is Primary) (wire: isPrimary)</td>
</tr>
<tr>
    <td><CopyableCode code="mcp_enabled" /></td>
    <td><code>boolean</code></td>
    <td>True if remote MCP clients can reach the service. MCP requests to a service with this off return 403. A read replica reports its primary's value and cannot be changed itself. (title: Postgres Service MCP Access) (wire: mcpEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="password" /></td>
    <td><code>string</code></td>
    <td>Password for the Postgres service. Only returned when the service is created or its password is reset. Omitted from every other response when Postgres credential redaction is enabled for the organization. Not guaranteed to be present — treat as optional.</td>
</tr>
<tr>
    <td><CopyableCode code="postgres_version" /></td>
    <td><code>string</code></td>
    <td> (19, 18, 17) (title: Postgres major version) (wire: postgresVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="provider" /></td>
    <td><code>string</code></td>
    <td>The cloud provider for a Postgres service. (aws, gcp) (title: Cloud provider)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>The cloud region for a Postgres service. (title: Service region)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>string</code></td>
    <td>The VM size for a Postgres service. One of 'c6gd.large', 'c6gd.xlarge', 'c6gd.2xlarge', 'c6gd.4xlarge', 'c6gd.8xlarge', 'c6gd.16xlarge', 'i7i.large', 'i7i.xlarge', 'i7i.2xlarge', 'i7i.4xlarge', 'i7i.8xlarge', 'i7i.12xlarge', 'i7i.16xlarge', 'i7i.24xlarge', 'i7ie.large', 'i7ie.xlarge', 'i7ie.2xlarge', 'i7ie.3xlarge', 'i7ie.6xlarge', 'i7ie.12xlarge', 'i7ie.18xlarge', 'i7ie.24xlarge', 'i8g.large', 'i8g.xlarge', 'i8g.2xlarge', 'i8g.4xlarge', 'i8g.8xlarge', 'i8g.16xlarge', 'i8g.24xlarge', 'i8ge.large', 'i8ge.xlarge', 'i8ge.2xlarge', 'i8ge.3xlarge', 'i8ge.6xlarge', 'i8ge.12xlarge', 'i8ge.18xlarge', 'i8ge.24xlarge', 'm6gd.large', 'm6gd.xlarge', 'm6gd.2xlarge', 'm6gd.4xlarge', 'm6gd.8xlarge', 'm6gd.16xlarge', 'm6id.large', 'm6id.xlarge', 'm6id.2xlarge', 'm6id.4xlarge', 'm6id.8xlarge', 'm6id.16xlarge', 'm8gd.large', 'm8gd.xlarge', 'm8gd.2xlarge', 'm8gd.4xlarge', 'm8gd.8xlarge', 'm8gd.16xlarge', 'r6gd.medium', 'r6gd.large', 'r6gd.xlarge', 'r6gd.2xlarge', 'r6gd.4xlarge', 'r6gd.8xlarge', 'r6gd.12xlarge', 'r6gd.16xlarge', 'r6id.large', 'r6id.xlarge', 'r6id.2xlarge', 'r6id.4xlarge', 'r6id.8xlarge', 'r6id.12xlarge', 'r6id.16xlarge', 'r6id.24xlarge', 'r6id.32xlarge', 'r8gd.medium', 'r8gd.large', 'r8gd.xlarge', 'r8gd.2xlarge', 'r8gd.4xlarge', 'r8gd.8xlarge', 'r8gd.12xlarge', 'r8gd.16xlarge', 'r8gd.24xlarge', 'r8gd.48xlarge', 'c4a-highmem-lssd-4', 'c4a-highmem-lssd-8', 'c4a-highmem-lssd-16', 'c4a-highmem-lssd-32', 'c4a-highmem-lssd-48', 'c4a-highmem-lssd-64', 'c4a-highmem-lssd-72', 'c4a-standard-lssd-4', 'c4a-standard-lssd-8', 'c4a-standard-lssd-16', 'c4a-standard-lssd-32', 'c4a-standard-lssd-48', 'c4a-standard-lssd-64', 'c4a-standard-lssd-72', 'c4-highmem-lssd-4', 'c4-highmem-lssd-8', 'c4-highmem-lssd-16', 'c4-highmem-lssd-24', 'c4-highmem-lssd-32', 'c4-highmem-lssd-48', 'c4-highmem-lssd-96', 'c4-highmem-lssd-144', 'c4-highmem-lssd-192', 'c4-highmem-lssd-288', 'c4-standard-lssd-4', 'c4-standard-lssd-8', 'c4-standard-lssd-16', 'c4-standard-lssd-24', 'c4-standard-lssd-32', 'c4-standard-lssd-48', 'c4-standard-lssd-96', 'c4-standard-lssd-144', 'c4-standard-lssd-192', 'c4-standard-lssd-288', 'c4d-highmem-lssd-8', 'c4d-highmem-lssd-16', 'c4d-highmem-lssd-32', 'c4d-highmem-lssd-48', 'c4d-highmem-lssd-64', 'c4d-highmem-lssd-96', 'c4d-highmem-lssd-192', 'c4d-highmem-lssd-384', 'c4d-standard-lssd-8', 'c4d-standard-lssd-16', 'c4d-standard-lssd-32', 'c4d-standard-lssd-48', 'c4d-standard-lssd-64', 'c4d-standard-lssd-96', 'c4d-standard-lssd-192', 'c4d-standard-lssd-384', 'c3-standard-lssd-4', 'c3-standard-lssd-8', 'c3-standard-lssd-22', 'c3-standard-lssd-44', 'c3-standard-lssd-88', 'c3-standard-lssd-176', 'c3d-highmem-lssd-8', 'c3d-highmem-lssd-16', 'c3d-highmem-lssd-30', 'c3d-highmem-lssd-60', 'c3d-highmem-lssd-90', 'c3d-highmem-lssd-180', 'c3d-highmem-lssd-360', 'c3d-standard-lssd-8', 'c3d-standard-lssd-16', 'c3d-standard-lssd-30', 'c3d-standard-lssd-60', 'c3d-standard-lssd-90', 'c3d-standard-lssd-180', 'c3d-standard-lssd-360', 'z3-highmem-highlssd-8', 'z3-highmem-highlssd-16', 'z3-highmem-highlssd-22', 'z3-highmem-highlssd-32', 'z3-highmem-highlssd-44', 'z3-highmem-highlssd-88', 'z4d-highmem-standardlssd-16', 'z4d-highmem-standardlssd-32', 'z4d-highmem-standardlssd-48', 'z4d-highmem-standardlssd-64', 'z4d-highmem-standardlssd-96', 'z4d-highmem-standardlssd-192', 'z4d-highmem-standardlssd-384', 'z4d-highmem-highlssd-8', 'z4d-highmem-highlssd-16', 'z4d-highmem-highlssd-32', 'z4d-highmem-highlssd-48', 'z4d-highmem-highlssd-64', 'z4d-highmem-highlssd-96', 'z4d-highmem-highlssd-192', 'z3-highmem-standardlssd-14', 'z3-highmem-standardlssd-22', 'z3-highmem-standardlssd-44', 'z3-highmem-standardlssd-88', 'z3-highmem-standardlssd-176', 'n2-highmem-2xlssd-4', 'n2-highmem-2xlssd-8', 'n2-highmem-2xlssd-16', 'n2-highmem-2xlssd-32', 'n2-highmem-2xlssd-48', 'n2-highmem-2xlssd-64', 'n2-highmem-2xlssd-96', 'n2-standard-2xlssd-4', 'n2-standard-2xlssd-8', 'n2-standard-2xlssd-16', 'n2-standard-2xlssd-32', 'n2-standard-2xlssd-48', 'n2-standard-2xlssd-64', 'n2-standard-2xlssd-96', 'n2-highmem-4xlssd-2', 'n2-highmem-4xlssd-4', 'n2-highmem-4xlssd-8', 'n2-highmem-4xlssd-16', 'n2-highmem-4xlssd-32', 'n2-highmem-4xlssd-48', 'n2-highmem-8xlssd-2', 'n2-highmem-8xlssd-4', 'n2-highmem-8xlssd-8', 'n2-highmem-8xlssd-16', 'n2-highmem-8xlssd-32', 'n2-highmem-16xlssd-2', 'n2-highmem-16xlssd-4', 'n2-highmem-16xlssd-8', 'n2-highmem-16xlssd-16', 'n2-standard-4xlssd-2', 'n2-standard-4xlssd-4', 'n2-standard-4xlssd-8', 'n2-standard-4xlssd-16', 'n2-standard-4xlssd-32', 'n2-standard-4xlssd-48'. New sizes may be added, so clients must accept unknown values. (title: VM size, example: m8gd.large)</td>
</tr>
<tr>
    <td><CopyableCode code="standby_count" /></td>
    <td><code>integer</code></td>
    <td>Number of hot standby instances. Accepted values and defaults depend on `haType`: - “none”: 0 (default) - “async”: 1 (default) - “sync”: 1, or 2 (default)  When `haType` is updated without `standbyCount`, the default for the new `haType` applies. (0, 1, 2) (wire: standbyCount)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current state of the service (creating, restarting, running, replaying_wal, restoring_backup, finalizing_restore, unavailable, stopped, deleting) (title: Postgres Service State)</td>
</tr>
<tr>
    <td><CopyableCode code="storage_size" /></td>
    <td><code>integer</code></td>
    <td>The storage size, in GiB, which must be supported by the specified `size`. (title: Storage Size) (wire: storageSize)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use. (title: Postgres Tags)</td>
</tr>
<tr>
    <td><CopyableCode code="username" /></td>
    <td><code>string</code></td>
    <td>Username for the Postgres service</td>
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
    <td> (title: Unique Postgres service ID, example: f71df78e-ddad-82d0-8dfa-abbec741b82e)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters. (title: Postgres Service Name)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td> (example: 2026-03-26T20:51:16.384Z, title: Postgres Service creation timestamp) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="deletion_protection" /></td>
    <td><code>boolean</code></td>
    <td>When true, the service cannot be deleted until deletion protection is turned off. (title: Postgres Service Deletion Protection) (wire: deletionProtection)</td>
</tr>
<tr>
    <td><CopyableCode code="ha_type" /></td>
    <td><code>string</code></td>
    <td>Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in `standbyCount` (two by default). (none, async, sync) (wire: haType)</td>
</tr>
<tr>
    <td><CopyableCode code="is_primary" /></td>
    <td><code>boolean</code></td>
    <td>True if this service is the primary service in the data warehouse (title: Postgres Service is Primary) (wire: isPrimary)</td>
</tr>
<tr>
    <td><CopyableCode code="mcp_enabled" /></td>
    <td><code>boolean</code></td>
    <td>True if remote MCP clients can reach the service. MCP requests to a service with this off return 403. A read replica reports its primary's value and cannot be changed itself. (title: Postgres Service MCP Access) (wire: mcpEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="postgres_version" /></td>
    <td><code>string</code></td>
    <td> (19, 18, 17) (title: Postgres major version) (wire: postgresVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="provider" /></td>
    <td><code>string</code></td>
    <td>The cloud provider for a Postgres service. (aws, gcp) (title: Cloud provider)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>The cloud region for a Postgres service. (title: Service region)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>string</code></td>
    <td>The VM size for a Postgres service. One of 'c6gd.large', 'c6gd.xlarge', 'c6gd.2xlarge', 'c6gd.4xlarge', 'c6gd.8xlarge', 'c6gd.16xlarge', 'i7i.large', 'i7i.xlarge', 'i7i.2xlarge', 'i7i.4xlarge', 'i7i.8xlarge', 'i7i.12xlarge', 'i7i.16xlarge', 'i7i.24xlarge', 'i7ie.large', 'i7ie.xlarge', 'i7ie.2xlarge', 'i7ie.3xlarge', 'i7ie.6xlarge', 'i7ie.12xlarge', 'i7ie.18xlarge', 'i7ie.24xlarge', 'i8g.large', 'i8g.xlarge', 'i8g.2xlarge', 'i8g.4xlarge', 'i8g.8xlarge', 'i8g.16xlarge', 'i8g.24xlarge', 'i8ge.large', 'i8ge.xlarge', 'i8ge.2xlarge', 'i8ge.3xlarge', 'i8ge.6xlarge', 'i8ge.12xlarge', 'i8ge.18xlarge', 'i8ge.24xlarge', 'm6gd.large', 'm6gd.xlarge', 'm6gd.2xlarge', 'm6gd.4xlarge', 'm6gd.8xlarge', 'm6gd.16xlarge', 'm6id.large', 'm6id.xlarge', 'm6id.2xlarge', 'm6id.4xlarge', 'm6id.8xlarge', 'm6id.16xlarge', 'm8gd.large', 'm8gd.xlarge', 'm8gd.2xlarge', 'm8gd.4xlarge', 'm8gd.8xlarge', 'm8gd.16xlarge', 'r6gd.medium', 'r6gd.large', 'r6gd.xlarge', 'r6gd.2xlarge', 'r6gd.4xlarge', 'r6gd.8xlarge', 'r6gd.12xlarge', 'r6gd.16xlarge', 'r6id.large', 'r6id.xlarge', 'r6id.2xlarge', 'r6id.4xlarge', 'r6id.8xlarge', 'r6id.12xlarge', 'r6id.16xlarge', 'r6id.24xlarge', 'r6id.32xlarge', 'r8gd.medium', 'r8gd.large', 'r8gd.xlarge', 'r8gd.2xlarge', 'r8gd.4xlarge', 'r8gd.8xlarge', 'r8gd.12xlarge', 'r8gd.16xlarge', 'r8gd.24xlarge', 'r8gd.48xlarge', 'c4a-highmem-lssd-4', 'c4a-highmem-lssd-8', 'c4a-highmem-lssd-16', 'c4a-highmem-lssd-32', 'c4a-highmem-lssd-48', 'c4a-highmem-lssd-64', 'c4a-highmem-lssd-72', 'c4a-standard-lssd-4', 'c4a-standard-lssd-8', 'c4a-standard-lssd-16', 'c4a-standard-lssd-32', 'c4a-standard-lssd-48', 'c4a-standard-lssd-64', 'c4a-standard-lssd-72', 'c4-highmem-lssd-4', 'c4-highmem-lssd-8', 'c4-highmem-lssd-16', 'c4-highmem-lssd-24', 'c4-highmem-lssd-32', 'c4-highmem-lssd-48', 'c4-highmem-lssd-96', 'c4-highmem-lssd-144', 'c4-highmem-lssd-192', 'c4-highmem-lssd-288', 'c4-standard-lssd-4', 'c4-standard-lssd-8', 'c4-standard-lssd-16', 'c4-standard-lssd-24', 'c4-standard-lssd-32', 'c4-standard-lssd-48', 'c4-standard-lssd-96', 'c4-standard-lssd-144', 'c4-standard-lssd-192', 'c4-standard-lssd-288', 'c4d-highmem-lssd-8', 'c4d-highmem-lssd-16', 'c4d-highmem-lssd-32', 'c4d-highmem-lssd-48', 'c4d-highmem-lssd-64', 'c4d-highmem-lssd-96', 'c4d-highmem-lssd-192', 'c4d-highmem-lssd-384', 'c4d-standard-lssd-8', 'c4d-standard-lssd-16', 'c4d-standard-lssd-32', 'c4d-standard-lssd-48', 'c4d-standard-lssd-64', 'c4d-standard-lssd-96', 'c4d-standard-lssd-192', 'c4d-standard-lssd-384', 'c3-standard-lssd-4', 'c3-standard-lssd-8', 'c3-standard-lssd-22', 'c3-standard-lssd-44', 'c3-standard-lssd-88', 'c3-standard-lssd-176', 'c3d-highmem-lssd-8', 'c3d-highmem-lssd-16', 'c3d-highmem-lssd-30', 'c3d-highmem-lssd-60', 'c3d-highmem-lssd-90', 'c3d-highmem-lssd-180', 'c3d-highmem-lssd-360', 'c3d-standard-lssd-8', 'c3d-standard-lssd-16', 'c3d-standard-lssd-30', 'c3d-standard-lssd-60', 'c3d-standard-lssd-90', 'c3d-standard-lssd-180', 'c3d-standard-lssd-360', 'z3-highmem-highlssd-8', 'z3-highmem-highlssd-16', 'z3-highmem-highlssd-22', 'z3-highmem-highlssd-32', 'z3-highmem-highlssd-44', 'z3-highmem-highlssd-88', 'z4d-highmem-standardlssd-16', 'z4d-highmem-standardlssd-32', 'z4d-highmem-standardlssd-48', 'z4d-highmem-standardlssd-64', 'z4d-highmem-standardlssd-96', 'z4d-highmem-standardlssd-192', 'z4d-highmem-standardlssd-384', 'z4d-highmem-highlssd-8', 'z4d-highmem-highlssd-16', 'z4d-highmem-highlssd-32', 'z4d-highmem-highlssd-48', 'z4d-highmem-highlssd-64', 'z4d-highmem-highlssd-96', 'z4d-highmem-highlssd-192', 'z3-highmem-standardlssd-14', 'z3-highmem-standardlssd-22', 'z3-highmem-standardlssd-44', 'z3-highmem-standardlssd-88', 'z3-highmem-standardlssd-176', 'n2-highmem-2xlssd-4', 'n2-highmem-2xlssd-8', 'n2-highmem-2xlssd-16', 'n2-highmem-2xlssd-32', 'n2-highmem-2xlssd-48', 'n2-highmem-2xlssd-64', 'n2-highmem-2xlssd-96', 'n2-standard-2xlssd-4', 'n2-standard-2xlssd-8', 'n2-standard-2xlssd-16', 'n2-standard-2xlssd-32', 'n2-standard-2xlssd-48', 'n2-standard-2xlssd-64', 'n2-standard-2xlssd-96', 'n2-highmem-4xlssd-2', 'n2-highmem-4xlssd-4', 'n2-highmem-4xlssd-8', 'n2-highmem-4xlssd-16', 'n2-highmem-4xlssd-32', 'n2-highmem-4xlssd-48', 'n2-highmem-8xlssd-2', 'n2-highmem-8xlssd-4', 'n2-highmem-8xlssd-8', 'n2-highmem-8xlssd-16', 'n2-highmem-8xlssd-32', 'n2-highmem-16xlssd-2', 'n2-highmem-16xlssd-4', 'n2-highmem-16xlssd-8', 'n2-highmem-16xlssd-16', 'n2-standard-4xlssd-2', 'n2-standard-4xlssd-4', 'n2-standard-4xlssd-8', 'n2-standard-4xlssd-16', 'n2-standard-4xlssd-32', 'n2-standard-4xlssd-48'. New sizes may be added, so clients must accept unknown values. (title: VM size, example: m8gd.large)</td>
</tr>
<tr>
    <td><CopyableCode code="standby_count" /></td>
    <td><code>integer</code></td>
    <td>Number of hot standby instances. Accepted values and defaults depend on `haType`: - “none”: 0 (default) - “async”: 1 (default) - “sync”: 1, or 2 (default)  When `haType` is updated without `standbyCount`, the default for the new `haType` applies. (0, 1, 2) (wire: standbyCount)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current state of the service (creating, restarting, running, replaying_wal, restoring_backup, finalizing_restore, unavailable, stopped, deleting) (title: Postgres Service State)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use. (title: Postgres Tags)</td>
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
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns a Postgres service that belongs to the organization</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns a list of all Postgres services in the organization.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-provider"><code>provider</code></a>, <a href="#parameter-region"><code>region</code></a>, <a href="#parameter-size"><code>size</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Creates a new Postgres service in the organization and returns it. The service is started asynchronously.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Update a Postgres service that belongs to the organization. **WARNING:** Changing the name also updates the host name and certificates for the service.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-postgres_id"><code>postgres_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.</td>
</tr>
<tr>
    <td><a href="#restored_service"><CopyableCode code="restored_service" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-postgresId"><code>postgresId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-restoreTarget"><code>restoreTarget</code></a></td>
    <td></td>
    <td>Restore a Postgres database from continuous backup, optionally at a specific point in time.</td>
</tr>
<tr>
    <td><a href="#update_password"><CopyableCode code="update_password" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-postgresId"><code>postgresId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Sets a new password for a Postgres service's superuser account.</td>
</tr>
<tr>
    <td><a href="#update_state"><CopyableCode code="update_state" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-postgresId"><code>postgresId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Initiate a process for a Postgres service:&lt;br /&gt;* restart: Initiates a service restart&lt;br /&gt;* promote: Promotes a read replica to primary&lt;br /&gt;* switchover: Switch a primary over to a standby. If there is no standby, replace the primary with a newly provisioned server and switch over to it.&lt;br /&gt;</td>
</tr>
<tr>
    <td><a href="#read_replica"><CopyableCode code="read_replica" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-postgresId"><code>postgresId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a></td>
    <td></td>
    <td>Initiate the process to create a new read replica for a Postgres service.</td>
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
<tr id="parameter-postgresId">
    <td><CopyableCode code="postgresId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested Postgres service.</td>
</tr>
<tr id="parameter-postgres_id">
    <td><CopyableCode code="postgres_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the requested Postgres service. (wire: postgresId)</td>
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

Returns a Postgres service that belongs to the organization

```sql
SELECT
id,
name,
connection_string,
created_at,
deletion_protection,
earliest_restore_time,
ha_type,
hostname,
ip_access_list,
is_primary,
mcp_enabled,
password,
postgres_version,
provider,
region,
size,
standby_count,
state,
storage_size,
tags,
username
FROM clickhouse.postgres.services
WHERE postgres_id = '{{ postgres_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

Returns a list of all Postgres services in the organization.

```sql
SELECT
id,
name,
created_at,
deletion_protection,
ha_type,
is_primary,
mcp_enabled,
postgres_version,
provider,
region,
size,
standby_count,
state,
tags
FROM clickhouse.postgres.services
WHERE organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Creates a new Postgres service in the organization and returns it. The service is started asynchronously.

```sql
INSERT INTO clickhouse.postgres.services (
name,
provider,
region,
postgres_version,
size,
ha_type,
standby_count,
tags,
ip_access_list,
pg_config,
pg_bouncer_config,
organization_id
)
SELECT 
'{{ name }}' /* required */,
'{{ provider }}' /* required */,
'{{ region }}' /* required */,
'{{ postgres_version }}',
'{{ size }}' /* required */,
'{{ ha_type }}',
{{ standby_count }},
'{{ tags }}',
'{{ ip_access_list }}',
'{{ pg_config }}',
'{{ pg_bouncer_config }}',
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
- name: services
  props:
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the services resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the Postgres service. Alphanumerical string with whitespaces up to 50 characters.
    - name: provider
      value: "{{ provider }}"
      description: |
        The cloud provider for a Postgres service.
      valid_values: ['aws', 'gcp']
    - name: region
      value: "{{ region }}"
      description: |
        The cloud region for a Postgres service.
    - name: postgres_version
      value: "{{ postgres_version }}"
      valid_values: ['19', '18', '17']
    - name: size
      value: "{{ size }}"
      description: |
        The VM size for a Postgres service. One of 'c6gd.large', 'c6gd.xlarge', 'c6gd.2xlarge', 'c6gd.4xlarge', 'c6gd.8xlarge', 'c6gd.16xlarge', 'i7i.large', 'i7i.xlarge', 'i7i.2xlarge', 'i7i.4xlarge', 'i7i.8xlarge', 'i7i.12xlarge', 'i7i.16xlarge', 'i7i.24xlarge', 'i7ie.large', 'i7ie.xlarge', 'i7ie.2xlarge', 'i7ie.3xlarge', 'i7ie.6xlarge', 'i7ie.12xlarge', 'i7ie.18xlarge', 'i7ie.24xlarge', 'i8g.large', 'i8g.xlarge', 'i8g.2xlarge', 'i8g.4xlarge', 'i8g.8xlarge', 'i8g.16xlarge', 'i8g.24xlarge', 'i8ge.large', 'i8ge.xlarge', 'i8ge.2xlarge', 'i8ge.3xlarge', 'i8ge.6xlarge', 'i8ge.12xlarge', 'i8ge.18xlarge', 'i8ge.24xlarge', 'm6gd.large', 'm6gd.xlarge', 'm6gd.2xlarge', 'm6gd.4xlarge', 'm6gd.8xlarge', 'm6gd.16xlarge', 'm6id.large', 'm6id.xlarge', 'm6id.2xlarge', 'm6id.4xlarge', 'm6id.8xlarge', 'm6id.16xlarge', 'm8gd.large', 'm8gd.xlarge', 'm8gd.2xlarge', 'm8gd.4xlarge', 'm8gd.8xlarge', 'm8gd.16xlarge', 'r6gd.medium', 'r6gd.large', 'r6gd.xlarge', 'r6gd.2xlarge', 'r6gd.4xlarge', 'r6gd.8xlarge', 'r6gd.12xlarge', 'r6gd.16xlarge', 'r6id.large', 'r6id.xlarge', 'r6id.2xlarge', 'r6id.4xlarge', 'r6id.8xlarge', 'r6id.12xlarge', 'r6id.16xlarge', 'r6id.24xlarge', 'r6id.32xlarge', 'r8gd.medium', 'r8gd.large', 'r8gd.xlarge', 'r8gd.2xlarge', 'r8gd.4xlarge', 'r8gd.8xlarge', 'r8gd.12xlarge', 'r8gd.16xlarge', 'r8gd.24xlarge', 'r8gd.48xlarge', 'c4a-highmem-lssd-4', 'c4a-highmem-lssd-8', 'c4a-highmem-lssd-16', 'c4a-highmem-lssd-32', 'c4a-highmem-lssd-48', 'c4a-highmem-lssd-64', 'c4a-highmem-lssd-72', 'c4a-standard-lssd-4', 'c4a-standard-lssd-8', 'c4a-standard-lssd-16', 'c4a-standard-lssd-32', 'c4a-standard-lssd-48', 'c4a-standard-lssd-64', 'c4a-standard-lssd-72', 'c4-highmem-lssd-4', 'c4-highmem-lssd-8', 'c4-highmem-lssd-16', 'c4-highmem-lssd-24', 'c4-highmem-lssd-32', 'c4-highmem-lssd-48', 'c4-highmem-lssd-96', 'c4-highmem-lssd-144', 'c4-highmem-lssd-192', 'c4-highmem-lssd-288', 'c4-standard-lssd-4', 'c4-standard-lssd-8', 'c4-standard-lssd-16', 'c4-standard-lssd-24', 'c4-standard-lssd-32', 'c4-standard-lssd-48', 'c4-standard-lssd-96', 'c4-standard-lssd-144', 'c4-standard-lssd-192', 'c4-standard-lssd-288', 'c4d-highmem-lssd-8', 'c4d-highmem-lssd-16', 'c4d-highmem-lssd-32', 'c4d-highmem-lssd-48', 'c4d-highmem-lssd-64', 'c4d-highmem-lssd-96', 'c4d-highmem-lssd-192', 'c4d-highmem-lssd-384', 'c4d-standard-lssd-8', 'c4d-standard-lssd-16', 'c4d-standard-lssd-32', 'c4d-standard-lssd-48', 'c4d-standard-lssd-64', 'c4d-standard-lssd-96', 'c4d-standard-lssd-192', 'c4d-standard-lssd-384', 'c3-standard-lssd-4', 'c3-standard-lssd-8', 'c3-standard-lssd-22', 'c3-standard-lssd-44', 'c3-standard-lssd-88', 'c3-standard-lssd-176', 'c3d-highmem-lssd-8', 'c3d-highmem-lssd-16', 'c3d-highmem-lssd-30', 'c3d-highmem-lssd-60', 'c3d-highmem-lssd-90', 'c3d-highmem-lssd-180', 'c3d-highmem-lssd-360', 'c3d-standard-lssd-8', 'c3d-standard-lssd-16', 'c3d-standard-lssd-30', 'c3d-standard-lssd-60', 'c3d-standard-lssd-90', 'c3d-standard-lssd-180', 'c3d-standard-lssd-360', 'z3-highmem-highlssd-8', 'z3-highmem-highlssd-16', 'z3-highmem-highlssd-22', 'z3-highmem-highlssd-32', 'z3-highmem-highlssd-44', 'z3-highmem-highlssd-88', 'z4d-highmem-standardlssd-16', 'z4d-highmem-standardlssd-32', 'z4d-highmem-standardlssd-48', 'z4d-highmem-standardlssd-64', 'z4d-highmem-standardlssd-96', 'z4d-highmem-standardlssd-192', 'z4d-highmem-standardlssd-384', 'z4d-highmem-highlssd-8', 'z4d-highmem-highlssd-16', 'z4d-highmem-highlssd-32', 'z4d-highmem-highlssd-48', 'z4d-highmem-highlssd-64', 'z4d-highmem-highlssd-96', 'z4d-highmem-highlssd-192', 'z3-highmem-standardlssd-14', 'z3-highmem-standardlssd-22', 'z3-highmem-standardlssd-44', 'z3-highmem-standardlssd-88', 'z3-highmem-standardlssd-176', 'n2-highmem-2xlssd-4', 'n2-highmem-2xlssd-8', 'n2-highmem-2xlssd-16', 'n2-highmem-2xlssd-32', 'n2-highmem-2xlssd-48', 'n2-highmem-2xlssd-64', 'n2-highmem-2xlssd-96', 'n2-standard-2xlssd-4', 'n2-standard-2xlssd-8', 'n2-standard-2xlssd-16', 'n2-standard-2xlssd-32', 'n2-standard-2xlssd-48', 'n2-standard-2xlssd-64', 'n2-standard-2xlssd-96', 'n2-highmem-4xlssd-2', 'n2-highmem-4xlssd-4', 'n2-highmem-4xlssd-8', 'n2-highmem-4xlssd-16', 'n2-highmem-4xlssd-32', 'n2-highmem-4xlssd-48', 'n2-highmem-8xlssd-2', 'n2-highmem-8xlssd-4', 'n2-highmem-8xlssd-8', 'n2-highmem-8xlssd-16', 'n2-highmem-8xlssd-32', 'n2-highmem-16xlssd-2', 'n2-highmem-16xlssd-4', 'n2-highmem-16xlssd-8', 'n2-highmem-16xlssd-16', 'n2-standard-4xlssd-2', 'n2-standard-4xlssd-4', 'n2-standard-4xlssd-8', 'n2-standard-4xlssd-16', 'n2-standard-4xlssd-32', 'n2-standard-4xlssd-48'. New sizes may be added, so clients must accept unknown values.
    - name: ha_type
      value: "{{ ha_type }}"
      description: |
        Type of high availability: “none” for no replication, “async” for asynchronous replication to a single standby, and “sync” for synchronous replication to the number of standbys in \`standbyCount\` (two by default).
      valid_values: ['none', 'async', 'sync']
    - name: standby_count
      value: {{ standby_count }}
      description: |
        Number of hot standby instances. Accepted values and defaults depend on \`haType\`:
        - “none”: 0 (default)
        - “async”: 1 (default)
        - “sync”: 1, or 2 (default)
        When \`haType\` is updated without \`standbyCount\`, the default for the new \`haType\` applies.
      valid_values: ['0', '1', '2']
    - name: tags
      description: |
        Tags associated with the Postgres service. Tag keys starting with “chc_” are reserved for internal use.
      value:
        - key: "{{ key }}"
          value: "{{ value }}"
    - name: ip_access_list
      description: |
        IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.
      value:
        - id: "{{ id }}"
          source: "{{ source }}"
          portRange: "{{ portRange }}"
          description: "{{ description }}"
    - name: pg_config
      description: |
        Postgres [runtime configuration](https://www.postgresql.org/docs/current/runtime-config.html) configuration.
      value:
        max_connections: "{{ max_connections }}"
        default_transaction_isolation: "{{ default_transaction_isolation }}"
        ssl_min_protocol_version: "{{ ssl_min_protocol_version }}"
        default_toast_compression: "{{ default_toast_compression }}"
        maintenance_work_mem: "{{ maintenance_work_mem }}"
        work_mem: "{{ work_mem }}"
        effective_cache_size: "{{ effective_cache_size }}"
        random_page_cost: "{{ random_page_cost }}"
        effective_io_concurrency: "{{ effective_io_concurrency }}"
        max_worker_processes: "{{ max_worker_processes }}"
        max_parallel_workers: "{{ max_parallel_workers }}"
        max_parallel_workers_per_gather: "{{ max_parallel_workers_per_gather }}"
        max_parallel_maintenance_workers: "{{ max_parallel_maintenance_workers }}"
        shared_memory_percent: "{{ shared_memory_percent }}"
        temp_buffers: "{{ temp_buffers }}"
        hash_mem_multiplier: "{{ hash_mem_multiplier }}"
        enable_parallel_hash: "{{ enable_parallel_hash }}"
        maintenance_io_concurrency: "{{ maintenance_io_concurrency }}"
        io_method: "{{ io_method }}"
        io_workers: "{{ io_workers }}"
        io_min_workers: "{{ io_min_workers }}"
        io_max_workers: "{{ io_max_workers }}"
        bgwriter_delay: "{{ bgwriter_delay }}"
        bgwriter_flush_after: "{{ bgwriter_flush_after }}"
        bgwriter_lru_maxpages: "{{ bgwriter_lru_maxpages }}"
        bgwriter_lru_multiplier: "{{ bgwriter_lru_multiplier }}"
        statement_timeout: "{{ statement_timeout }}"
        lock_timeout: "{{ lock_timeout }}"
        idle_session_timeout: "{{ idle_session_timeout }}"
        idle_in_transaction_session_timeout: "{{ idle_in_transaction_session_timeout }}"
        transaction_timeout: "{{ transaction_timeout }}"
        wal_sender_timeout: "{{ wal_sender_timeout }}"
        wal_keep_size: "{{ wal_keep_size }}"
        min_wal_size: "{{ min_wal_size }}"
        max_wal_size: "{{ max_wal_size }}"
        checkpoint_timeout: "{{ checkpoint_timeout }}"
        max_slot_wal_keep_size: "{{ max_slot_wal_keep_size }}"
        wal_compression: "{{ wal_compression }}"
        wal_buffers: "{{ wal_buffers }}"
        max_replication_slots: "{{ max_replication_slots }}"
        max_wal_senders: "{{ max_wal_senders }}"
        max_logical_replication_workers: "{{ max_logical_replication_workers }}"
        max_repack_replication_slots: "{{ max_repack_replication_slots }}"
        max_sync_workers_per_subscription: "{{ max_sync_workers_per_subscription }}"
        logical_decoding_work_mem: "{{ logical_decoding_work_mem }}"
        autovacuum_max_workers: "{{ autovacuum_max_workers }}"
        autovacuum_max_parallel_workers: "{{ autovacuum_max_parallel_workers }}"
        autovacuum_naptime: "{{ autovacuum_naptime }}"
        autovacuum_work_mem: "{{ autovacuum_work_mem }}"
        autovacuum_vacuum_scale_factor: "{{ autovacuum_vacuum_scale_factor }}"
        autovacuum_analyze_scale_factor: "{{ autovacuum_analyze_scale_factor }}"
        autovacuum_vacuum_insert_scale_factor: "{{ autovacuum_vacuum_insert_scale_factor }}"
        autovacuum_vacuum_threshold: "{{ autovacuum_vacuum_threshold }}"
        autovacuum_analyze_threshold: "{{ autovacuum_analyze_threshold }}"
        autovacuum_vacuum_insert_threshold: "{{ autovacuum_vacuum_insert_threshold }}"
        autovacuum_freeze_max_age: "{{ autovacuum_freeze_max_age }}"
        autovacuum_vacuum_cost_limit: "{{ autovacuum_vacuum_cost_limit }}"
        autovacuum_vacuum_cost_delay: "{{ autovacuum_vacuum_cost_delay }}"
        vacuum_cost_delay: "{{ vacuum_cost_delay }}"
        log_min_duration_statement: "{{ log_min_duration_statement }}"
        log_temp_files: "{{ log_temp_files }}"
        log_lock_waits: "{{ log_lock_waits }}"
        log_parameter_max_length: "{{ log_parameter_max_length }}"
        track_activity_query_size: "{{ track_activity_query_size }}"
    - name: pg_bouncer_config
      value: "{{ pg_bouncer_config }}"
      description: |
        PgBouncer [runtime configuration](https://www.pgbouncer.org/config.html) configuration.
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

Update a Postgres service that belongs to the organization. **WARNING:** Changing the name also updates the host name and certificates for the service.

```sql
UPDATE clickhouse.postgres.services
SET 
ip_access_list = '{{ ip_access_list }}',
name = '{{ name }}',
size = '{{ size }}',
ha_type = '{{ ha_type }}',
standby_count = {{ standby_count }},
tags = '{{ tags }}',
deletion_protection = {{ deletion_protection }},
mcp_enabled = {{ mcp_enabled }}
WHERE 
postgres_id = '{{ postgres_id }}' --required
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

Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.

```sql
DELETE FROM clickhouse.postgres.services
WHERE postgres_id = '{{ postgres_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="restored_service"
    values={[
        { label: 'restored_service', value: 'restored_service' },
        { label: 'update_password', value: 'update_password' },
        { label: 'update_state', value: 'update_state' },
        { label: 'read_replica', value: 'read_replica' }
    ]}
>
<TabItem value="restored_service">

Restore a Postgres database from continuous backup, optionally at a specific point in time.

```sql
EXEC clickhouse.postgres.services.restored_service 
@postgresId='{{ postgresId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"name": "{{ name }}", 
"restoreTarget": "{{ restoreTarget }}", 
"pgConfig": "{{ pgConfig }}", 
"pgBouncerConfig": "{{ pgBouncerConfig }}", 
"tags": "{{ tags }}"
}'
;
```
</TabItem>
<TabItem value="update_password">

Sets a new password for a Postgres service's superuser account.

```sql
EXEC clickhouse.postgres.services.update_password 
@postgresId='{{ postgresId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"password": "{{ password }}"
}'
;
```
</TabItem>
<TabItem value="update_state">

Initiate a process for a Postgres service:&lt;br /&gt;* restart: Initiates a service restart&lt;br /&gt;* promote: Promotes a read replica to primary&lt;br /&gt;* switchover: Switch a primary over to a standby. If there is no standby, replace the primary with a newly provisioned server and switch over to it.&lt;br /&gt;

```sql
EXEC clickhouse.postgres.services.update_state 
@postgresId='{{ postgresId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"command": "{{ command }}"
}'
;
```
</TabItem>
<TabItem value="read_replica">

Initiate the process to create a new read replica for a Postgres service.

```sql
EXEC clickhouse.postgres.services.read_replica 
@postgresId='{{ postgresId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"name": "{{ name }}", 
"pgConfig": "{{ pgConfig }}", 
"pgBouncerConfig": "{{ pgBouncerConfig }}", 
"tags": "{{ tags }}"
}'
;
```
</TabItem>
</Tabs>
