--- 
title: clickpipes
hide_title: false
hide_table_of_contents: false
keywords:
  - clickpipes
  - clickpipes
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the clickpipes resource in the clickhouse clickpipes service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>clickpipes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="clickpipes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.clickpipes.clickpipes" /></td></tr>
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
    <td>Unique ClickPipe ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the ClickPipe. (example: my_postgres_pipe)</td>
</tr>
<tr>
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the service this ClickPipe belongs to. (wire: serviceId)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp of the ClickPipe in ISO 8601 format. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="field_mappings" /></td>
    <td><code>array</code></td>
    <td>Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings. (wire: fieldMappings)</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="settings" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error). (Unknown, Provisioning, Running, Degraded, Stopping, Stopped, Failed, Completed, InternalError, Setup, Snapshot, Paused, Pausing, Modifying, Resync) (example: Running)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last update timestamp of the ClickPipe in ISO 8601 format. (example: 2026-03-26T21:04:52Z) (wire: updatedAt)</td>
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
    <td>Unique ClickPipe ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the ClickPipe. (example: my_postgres_pipe)</td>
</tr>
<tr>
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the service this ClickPipe belongs to. (wire: serviceId)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Creation timestamp of the ClickPipe in ISO 8601 format. (example: 2026-03-26T20:51:16Z) (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="field_mappings" /></td>
    <td><code>array</code></td>
    <td>Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings. (wire: fieldMappings)</td>
</tr>
<tr>
    <td><CopyableCode code="scaling" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="settings" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current lifecycle state of the ClickPipe. For database pipes: "Provisioning" (initial setup), "Setup" (configuring replication), "Snapshot" (initial data load), "Running" (actively replicating), "Pausing" (transitioning to paused state), "Paused" (temporarily paused), "Modifying" (applying configuration updates), "Resync" (swapping resync tables with original tables), "Failed" (error occurred), "Unknown". For streaming/object storage pipes (Kafka, Kinesis, S3): "Unknown" (initial state), "Provisioning" (setting up resources), "Running" (actively ingesting data), "Stopping" (transitioning to stopped state), "Stopped" (manually stopped, can be restarted), "Completed" (batch ingestion finished for object storage), "Failed" (error occurred, pipe stopped), "InternalError" (internal system error). (Unknown, Provisioning, Running, Degraded, Stopping, Stopped, Failed, Completed, InternalError, Setup, Snapshot, Paused, Pausing, Modifying, Resync) (example: Running)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string (date-time)</code></td>
    <td>Last update timestamp of the ClickPipe in ISO 8601 format. (example: 2026-03-26T21:04:52Z) (wire: updatedAt)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_pipe_id"><code>click_pipe_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Returns the specified ClickPipe.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>Returns the ClickPipes in the specified service. If neither `limit` nor `cursor` is provided, returns all ClickPipes. In this case, `limit` and `totalCount` both equal the number of ClickPipes, and `nextCursor` is `null`. To paginate results, provide `limit` or `cursor`. Paginated results are sorted by creation date in descending order. Use `limit` to set the page size (default: 50). The server caps `limit` at its maximum page size and may return fewer results. Each response includes `limit`, `totalCount`, and `nextCursor`. To retrieve the next page, pass `nextCursor` as the `cursor` query parameter. Continue until `nextCursor` is `null`.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-source"><code>source</code></a>, <a href="#parameter-destination"><code>destination</code></a></td>
    <td></td>
    <td>Create a new ClickPipe.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_pipe_id"><code>click_pipe_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Update the specified ClickPipe. Source fields not present in the per-source update schemas are immutable after creation. For Kafka sources, values submitted for immutable fields (type, format, brokers, topics, consumerGroup, offset, schemaRegistry, exactlyOnce, tombstoneMode) are not applied, except schema registry credentials, which are rejected. Changing how a Postgres, MySQL or MongoDB pipe connects requires credentials with a password in the same request. This covers host, port, uri, tlsHost, caCertificate, turning off TLS or certificate checks, and switching to basic authentication. Pipes using IAM_ROLE or SERVICE_ACCOUNT_WORKLOAD_IDENTITY don't need a password.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-click_pipe_id"><code>click_pipe_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>Delete the specified ClickPipe.</td>
</tr>
<tr>
    <td><a href="#schema_discovery"><CopyableCode code="schema_discovery" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-source"><code>source</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Infers the schema (field names and ClickHouse data types) of a ClickPipe source without creating a pipe. Supported for Kafka, Kinesis, Pub/Sub, and object storage sources. Object storage inference runs on the destination service, which must be running.</td>
</tr>
<tr>
    <td><a href="#update_state"><CopyableCode code="update_state" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-serviceId"><code>serviceId</code></a>, <a href="#parameter-clickPipeId"><code>clickPipeId</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-command"><code>command</code></a></td>
    <td></td>
    <td>Start, stop or resync ClickPipe. Stopping a ClickPipe will stop the ingestion process from any state. Starting is allowed for ClickPipes in the "Stopped" state or with a "Failed" state. Resyncing is only for Postgres and MySQL pipes and can be done from any state. Resyncing also requires database access to the service; starting and stopping do not.</td>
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
<tr id="parameter-clickPipeId">
    <td><CopyableCode code="clickPipeId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickPipe to update state.</td>
</tr>
<tr id="parameter-click_pipe_id">
    <td><CopyableCode code="click_pipe_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the ClickPipe to delete. (wire: clickPipeId)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-serviceId">
    <td><CopyableCode code="serviceId" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the service that owns the ClickPipe.</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the service that owns the ClickPipe. (wire: serviceId)</td>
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

Returns the specified ClickPipe.

```sql
SELECT
id,
name,
service_id,
created_at,
destination,
field_mappings,
scaling,
settings,
source,
state,
updated_at
FROM clickhouse.clickpipes.clickpipes
WHERE service_id = '{{ service_id }}' -- required
AND click_pipe_id = '{{ click_pipe_id }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

Returns the ClickPipes in the specified service. If neither `limit` nor `cursor` is provided, returns all ClickPipes. In this case, `limit` and `totalCount` both equal the number of ClickPipes, and `nextCursor` is `null`. To paginate results, provide `limit` or `cursor`. Paginated results are sorted by creation date in descending order. Use `limit` to set the page size (default: 50). The server caps `limit` at its maximum page size and may return fewer results. Each response includes `limit`, `totalCount`, and `nextCursor`. To retrieve the next page, pass `nextCursor` as the `cursor` query parameter. Continue until `nextCursor` is `null`.

```sql
SELECT
id,
name,
service_id,
created_at,
destination,
field_mappings,
scaling,
settings,
source,
state,
updated_at
FROM clickhouse.clickpipes.clickpipes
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new ClickPipe.

```sql
INSERT INTO clickhouse.clickpipes.clickpipes (
name,
source,
destination,
field_mappings,
scaling,
settings,
start_paused,
service_id,
organization_id
)
SELECT 
'{{ name }}' /* required */,
'{{ source }}' /* required */,
'{{ destination }}' /* required */,
'{{ field_mappings }}',
'{{ scaling }}',
'{{ settings }}',
{{ start_paused }},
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
- name: clickpipes
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the clickpipes resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the clickpipes resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the ClickPipe.
    - name: source
      value:
        kafka:
          type: "{{ type }}"
          format: "{{ format }}"
          brokers: "{{ brokers }}"
          topics: "{{ topics }}"
          consumerGroup: "{{ consumerGroup }}"
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          offset:
            strategy: "{{ strategy }}"
            timestamp: "{{ timestamp }}"
          schemaRegistry:
            type: "{{ type }}"
            url: "{{ url }}"
            authentication: "{{ authentication }}"
            caCertificate: "{{ caCertificate }}"
            tokenUrl: "{{ tokenUrl }}"
            scope: "{{ scope }}"
            audience: "{{ audience }}"
            credentials:
              username: "{{ username }}"
              password: "{{ password }}"
              clientId: "{{ clientId }}"
              clientSecret: "{{ clientSecret }}"
            glueRegion: "{{ glueRegion }}"
            glueRegistryName: "{{ glueRegistryName }}"
            glueRoleArn: "{{ glueRoleArn }}"
          caCertificate: "{{ caCertificate }}"
          reversePrivateEndpointIds:
            - "{{ reversePrivateEndpointIds }}"
          exactlyOnce: {{ exactlyOnce }}
          tombstoneMode: "{{ tombstoneMode }}"
          credentials:
            username: "{{ username }}"
            password: "{{ password }}"
            accessKeyId: "{{ accessKeyId }}"
            secretKey: "{{ secretKey }}"
            connectionString: "{{ connectionString }}"
            certificate: "{{ certificate }}"
            privateKey: "{{ privateKey }}"
          protobufSchema: "{{ protobufSchema }}"
        objectStorage:
          type: "{{ type }}"
          format: "{{ format }}"
          url: "{{ url }}"
          delimiter: "{{ delimiter }}"
          skipFirstLines: {{ skipFirstLines }}
          compression: "{{ compression }}"
          isContinuous: {{ isContinuous }}
          queueUrl: "{{ queueUrl }}"
          skipInitialLoad: {{ skipInitialLoad }}
          startAfter: "{{ startAfter }}"
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          path: "{{ path }}"
          azureContainerName: "{{ azureContainerName }}"
          accessKey:
            accessKeyId: "{{ accessKeyId }}"
            secretKey: "{{ secretKey }}"
          connectionString: "{{ connectionString }}"
          serviceAccountKey: "{{ serviceAccountKey }}"
        kinesis:
          format: "{{ format }}"
          streamName: "{{ streamName }}"
          region: "{{ region }}"
          useEnhancedFanOut: {{ useEnhancedFanOut }}
          iteratorType: "{{ iteratorType }}"
          timestamp: {{ timestamp }}
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          schemaRegistry:
            type: "{{ type }}"
            glueRegion: "{{ glueRegion }}"
            glueRegistryName: "{{ glueRegistryName }}"
            glueRoleArn: "{{ glueRoleArn }}"
          accessKey:
            accessKeyId: "{{ accessKeyId }}"
            secretKey: "{{ secretKey }}"
          protobufSchema: "{{ protobufSchema }}"
        pubsub:
          format: "{{ format }}"
          projectId: "{{ projectId }}"
          topic: "{{ topic }}"
          authentication: "{{ authentication }}"
          seekType: "{{ seekType }}"
          seekTimestamp: "{{ seekTimestamp }}"
          filter: "{{ filter }}"
          enableOrdering: {{ enableOrdering }}
          ackDeadline: {{ ackDeadline }}
          exactlyOnce: {{ exactlyOnce }}
          serviceAccountKey:
            serviceAccountFile: "{{ serviceAccountFile }}"
        postgres:
          type: "{{ type }}"
          credentials:
            username: "{{ username }}"
            password: "{{ password }}"
          host: "{{ host }}"
          port: {{ port }}
          database: "{{ database }}"
          settings:
            syncIntervalSeconds: {{ syncIntervalSeconds }}
            pullBatchSize: {{ pullBatchSize }}
            publicationName: "{{ publicationName }}"
            replicationMode: "{{ replicationMode }}"
            replicationSlotName: "{{ replicationSlotName }}"
            allowNullableColumns: {{ allowNullableColumns }}
            initialLoadParallelism: {{ initialLoadParallelism }}
            snapshotNumRowsPerPartition: {{ snapshotNumRowsPerPartition }}
            snapshotNumberOfParallelTables: {{ snapshotNumberOfParallelTables }}
            enableFailoverSlots: {{ enableFailoverSlots }}
            deleteOnMerge: {{ deleteOnMerge }}
            useJsonNativeFormat: {{ useJsonNativeFormat }}
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          tlsHost: "{{ tlsHost }}"
          caCertificate: "{{ caCertificate }}"
          mutualTls:
            certificate: "{{ certificate }}"
            privateKey: "{{ privateKey }}"
          disableTls: {{ disableTls }}
          skipCertVerification: {{ skipCertVerification }}
          tableMappings:
            - sourceSchemaName: "{{ sourceSchemaName }}"
              sourceTable: "{{ sourceTable }}"
              targetTable: "{{ targetTable }}"
              excludedColumns: "{{ excludedColumns }}"
              useCustomSortingKey: {{ useCustomSortingKey }}
              sortingKeys: "{{ sortingKeys }}"
              tableEngine: "{{ tableEngine }}"
              partitionKey: "{{ partitionKey }}"
              partitionByExpr: "{{ partitionByExpr }}"
        mysql:
          type: "{{ type }}"
          credentials:
            username: "{{ username }}"
            password: "{{ password }}"
          host: "{{ host }}"
          port: {{ port }}
          settings:
            syncIntervalSeconds: {{ syncIntervalSeconds }}
            pullBatchSize: {{ pullBatchSize }}
            replicationMode: "{{ replicationMode }}"
            replicationMechanism: "{{ replicationMechanism }}"
            useCompression: {{ useCompression }}
            allowNullableColumns: {{ allowNullableColumns }}
            initialLoadParallelism: {{ initialLoadParallelism }}
            snapshotNumRowsPerPartition: {{ snapshotNumRowsPerPartition }}
            snapshotNumberOfParallelTables: {{ snapshotNumberOfParallelTables }}
            deleteOnMerge: {{ deleteOnMerge }}
            useJsonNativeFormat: {{ useJsonNativeFormat }}
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          tlsHost: "{{ tlsHost }}"
          caCertificate: "{{ caCertificate }}"
          disableTls: {{ disableTls }}
          skipCertVerification: {{ skipCertVerification }}
          serverId: {{ serverId }}
          skipBinlogRetentionCheck: {{ skipBinlogRetentionCheck }}
          tableMappings:
            - sourceSchemaName: "{{ sourceSchemaName }}"
              sourceTable: "{{ sourceTable }}"
              targetTable: "{{ targetTable }}"
              excludedColumns: "{{ excludedColumns }}"
              useCustomSortingKey: {{ useCustomSortingKey }}
              sortingKeys: "{{ sortingKeys }}"
              tableEngine: "{{ tableEngine }}"
              partitionKey: "{{ partitionKey }}"
              partitionByExpr: "{{ partitionByExpr }}"
        bigquery:
          snapshotStagingPath: "{{ snapshotStagingPath }}"
          settings:
            replicationMode: "{{ replicationMode }}"
            replicationMethod: "{{ replicationMethod }}"
            syncIntervalSeconds: {{ syncIntervalSeconds }}
            queryCdcPullSyncParallelism: {{ queryCdcPullSyncParallelism }}
            syncDelaySeconds: {{ syncDelaySeconds }}
            pullWindowSizeSeconds: {{ pullWindowSizeSeconds }}
            syncCron: "{{ syncCron }}"
            allowNullableColumns: {{ allowNullableColumns }}
            initialLoadParallelism: {{ initialLoadParallelism }}
            snapshotNumRowsPerPartition: {{ snapshotNumRowsPerPartition }}
            snapshotNumberOfParallelTables: {{ snapshotNumberOfParallelTables }}
          tableMappings:
            - sourceDatasetName: "{{ sourceDatasetName }}"
              sourceTable: "{{ sourceTable }}"
              targetTable: "{{ targetTable }}"
              excludedColumns: "{{ excludedColumns }}"
              useCustomSortingKey: {{ useCustomSortingKey }}
              sortingKeys: "{{ sortingKeys }}"
              tableEngine: "{{ tableEngine }}"
              queryCdcWatermarkColumn: "{{ queryCdcWatermarkColumn }}"
              eventsFunction: "{{ eventsFunction }}"
          authentication: "{{ authentication }}"
          projectId: "{{ projectId }}"
          credentials:
            serviceAccountFile: "{{ serviceAccountFile }}"
        mongodb:
          credentials:
            username: "{{ username }}"
            password: "{{ password }}"
          type: "{{ type }}"
          uri: "{{ uri }}"
          readPreference: "{{ readPreference }}"
          authentication: "{{ authentication }}"
          iamRole: "{{ iamRole }}"
          tlsHost: "{{ tlsHost }}"
          disableTls: {{ disableTls }}
          skipCertVerification: {{ skipCertVerification }}
          caCertificate: "{{ caCertificate }}"
          settings:
            syncIntervalSeconds: {{ syncIntervalSeconds }}
            pullBatchSize: {{ pullBatchSize }}
            replicationMode: "{{ replicationMode }}"
            initialLoadParallelism: {{ initialLoadParallelism }}
            snapshotNumRowsPerPartition: {{ snapshotNumRowsPerPartition }}
            snapshotNumberOfParallelTables: {{ snapshotNumberOfParallelTables }}
            deleteOnMerge: {{ deleteOnMerge }}
            useJsonNativeFormat: {{ useJsonNativeFormat }}
          tableMappings:
            - sourceDatabaseName: "{{ sourceDatabaseName }}"
              sourceCollection: "{{ sourceCollection }}"
              targetTable: "{{ targetTable }}"
              tableEngine: "{{ tableEngine }}"
              structuredIngestion:
                enabled: {{ enabled }}
                dropUnexpectedValues: {{ dropUnexpectedValues }}
                columns:
                  - name: "{{ name }}"
                    type: "{{ type }}"
                excludedColumns:
                  - "{{ excludedColumns }}"
                sortingKeys:
                  - "{{ sortingKeys }}"
                partitionByExpr: "{{ partitionByExpr }}"
              mongoConfig:
                persistDeletedDocuments: {{ persistDeletedDocuments }}
        validateSamples: {{ validateSamples }}
    - name: destination
      value:
        database: "{{ database }}"
        table: "{{ table }}"
        managedTable: {{ managedTable }}
        tableDefinition:
          engine:
            type: "{{ type }}"
            versionColumnId: "{{ versionColumnId }}"
            columnIds:
              - "{{ columnIds }}"
          sortingKey:
            - "{{ sortingKey }}"
          partitionBy: "{{ partitionBy }}"
          primaryKey: "{{ primaryKey }}"
          ttl: "{{ ttl }}"
        columns:
          - name: "{{ name }}"
            type: "{{ type }}"
        roles:
          - "{{ roles }}"
    - name: field_mappings
      description: |
        Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.
      value:
        - sourceField: "{{ sourceField }}"
          destinationField: "{{ destinationField }}"
    - name: scaling
      value:
        replicas: {{ replicas }}
        replicaCpuMillicores: {{ replicaCpuMillicores }}
        replicaMemoryGb: {{ replicaMemoryGb }}
    - name: settings
      value:
        streaming_max_insert_wait_ms: {{ streaming_max_insert_wait_ms }}
        object_storage_concurrency: {{ object_storage_concurrency }}
        object_storage_polling_interval_ms: {{ object_storage_polling_interval_ms }}
        object_storage_max_insert_bytes: {{ object_storage_max_insert_bytes }}
        object_storage_max_file_count: {{ object_storage_max_file_count }}
        object_storage_max_file_size: {{ object_storage_max_file_size }}
        clickhouse_max_threads: {{ clickhouse_max_threads }}
        clickhouse_max_insert_threads: {{ clickhouse_max_insert_threads }}
        clickhouse_min_insert_block_size_bytes: {{ clickhouse_min_insert_block_size_bytes }}
        clickhouse_max_download_threads: {{ clickhouse_max_download_threads }}
        clickhouse_parallel_distributed_insert_select: {{ clickhouse_parallel_distributed_insert_select }}
        kafka_read_committed: {{ kafka_read_committed }}
        object_storage_use_cluster_function: {{ object_storage_use_cluster_function }}
        clickhouse_parallel_view_processing: {{ clickhouse_parallel_view_processing }}
    - name: start_paused
      value: {{ start_paused }}
      description: |
        Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.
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

Update the specified ClickPipe. Source fields not present in the per-source update schemas are immutable after creation. For Kafka sources, values submitted for immutable fields (type, format, brokers, topics, consumerGroup, offset, schemaRegistry, exactlyOnce, tombstoneMode) are not applied, except schema registry credentials, which are rejected. Changing how a Postgres, MySQL or MongoDB pipe connects requires credentials with a password in the same request. This covers host, port, uri, tlsHost, caCertificate, turning off TLS or certificate checks, and switching to basic authentication. Pipes using IAM_ROLE or SERVICE_ACCOUNT_WORKLOAD_IDENTITY don't need a password.

```sql
UPDATE clickhouse.clickpipes.clickpipes
SET 
name = '{{ name }}',
source = '{{ source }}',
destination = '{{ destination }}',
field_mappings = '{{ field_mappings }}',
settings = '{{ settings }}'
WHERE 
service_id = '{{ service_id }}' --required
AND click_pipe_id = '{{ click_pipe_id }}' --required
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

Delete the specified ClickPipe.

```sql
DELETE FROM clickhouse.clickpipes.clickpipes
WHERE service_id = '{{ service_id }}' --required
AND click_pipe_id = '{{ click_pipe_id }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="schema_discovery"
    values={[
        { label: 'schema_discovery', value: 'schema_discovery' },
        { label: 'update_state', value: 'update_state' }
    ]}
>
<TabItem value="schema_discovery">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Infers the schema (field names and ClickHouse data types) of a ClickPipe source without creating a pipe. Supported for Kafka, Kinesis, Pub/Sub, and object storage sources. Object storage inference runs on the destination service, which must be running.

```sql
EXEC clickhouse.clickpipes.clickpipes.schema_discovery 
@serviceId='{{ serviceId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"source": "{{ source }}"
}'
;
```
</TabItem>
<TabItem value="update_state">

Start, stop or resync ClickPipe. Stopping a ClickPipe will stop the ingestion process from any state. Starting is allowed for ClickPipes in the "Stopped" state or with a "Failed" state. Resyncing is only for Postgres and MySQL pipes and can be done from any state. Resyncing also requires database access to the service; starting and stopping do not.

```sql
EXEC clickhouse.clickpipes.clickpipes.update_state 
@serviceId='{{ serviceId }}' --required, 
@clickPipeId='{{ clickPipeId }}' --required, 
@organization_id='{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set 
@@json=
'{
"command": "{{ command }}"
}'
;
```
</TabItem>
</Tabs>
