--- 
title: jwt_providers
hide_title: false
hide_table_of_contents: false
keywords:
  - jwt_providers
  - services
  - clickhouse
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the jwt_providers resource in the clickhouse services service using SQL"
custom_edit_url: null
image: /img/stackql-clickhouse-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>jwt_providers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="jwt_providers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="clickhouse.services.jwt_providers" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`. (example: my-oidc-provider, pattern: &lt;code&gt;^&#91;a-z0-9-&#93;&#123;1,59&#125;$&lt;/code&gt;)</td>
</tr>
<tr>
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters. (example: my-clickhouse-service)</td>
</tr>
<tr>
    <td><CopyableCode code="issuer" /></td>
    <td><code>string</code></td>
    <td>Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters. (example: https:​//auth.example.com)</td>
</tr>
<tr>
    <td><CopyableCode code="jwks_url" /></td>
    <td><code>string</code></td>
    <td>Public `https:​//` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated. (example: https:​//auth.example.com/.well-known/jwks.json) (wire: jwksUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="roles_claim" /></td>
    <td><code>string</code></td>
    <td>Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured. (example: clickhouse:roles) (wire: rolesClaim)</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`. (example: my-oidc-provider, pattern: &lt;code&gt;^&#91;a-z0-9-&#93;&#123;1,59&#125;$&lt;/code&gt;)</td>
</tr>
<tr>
    <td><CopyableCode code="audience" /></td>
    <td><code>string</code></td>
    <td>Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters. (example: my-clickhouse-service)</td>
</tr>
<tr>
    <td><CopyableCode code="issuer" /></td>
    <td><code>string</code></td>
    <td>Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters. (example: https:​//auth.example.com)</td>
</tr>
<tr>
    <td><CopyableCode code="jwks_url" /></td>
    <td><code>string</code></td>
    <td>Public `https:​//` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated. (example: https:​//auth.example.com/.well-known/jwks.json) (wire: jwksUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="roles_claim" /></td>
    <td><code>string</code></td>
    <td>Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Absent when no roles claim is configured. (example: clickhouse:roles) (wire: rolesClaim)</td>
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
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-jwt_provider_name"><code>jwt_provider_name</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns a single JWT authentication provider of the service.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the JWT authentication providers configured on the service. A service has at most 5 providers.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist or is not visible to the caller.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-issuer"><code>issuer</code></a>, <a href="#parameter-audience"><code>audience</code></a>, <a href="#parameter-jwks_url"><code>jwks_url</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Adds a JWT authentication provider to the service. Users can then connect to the service with a JWT issued by the provider; they are signed in as the `default` user and receive the roles listed in the roles claim. The JWKS URL is fetched and validated before the provider is saved. If the service already has a provider with this name and the same configuration, the request succeeds without changing it, so it is safe to retry.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid field values, the JWKS URL is unreachable or does not return a key set with a supported signing key, or the service already has 5 providers.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist or is not visible to the caller.&lt;br /&gt;- 409: the service already has a provider with this name and a different configuration.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-jwt_provider_name"><code>jwt_provider_name</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-issuer"><code>issuer</code></a>, <a href="#parameter-audience"><code>audience</code></a>, <a href="#parameter-jwks_url"><code>jwks_url</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Replaces the configuration of a JWT authentication provider. The JWKS URL is fetched and validated before the change is saved.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name or field values, or the JWKS URL is unreachable or does not return a key set with a supported signing key.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-service_id"><code>service_id</code></a>, <a href="#parameter-jwt_provider_name"><code>jwt_provider_name</code></a>, <a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td></td>
    <td>**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.</td>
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
<tr id="parameter-jwt_provider_name">
    <td><CopyableCode code="jwt_provider_name" /></td>
    <td><code>string</code></td>
    <td>Name of the JWT authentication provider. (wire: jwtProviderName)</td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>ClickHouse Cloud organization ID. Resolved from the CLICKHOUSE_ORG_ID environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE organization_id = &lt;uuid&gt;. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: CLICKHOUSE_ORG_ID)</td>
</tr>
<tr id="parameter-service_id">
    <td><CopyableCode code="service_id" /></td>
    <td><code>string (uuid)</code></td>
    <td>ID of the service. (wire: serviceId)</td>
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns a single JWT authentication provider of the service.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.

```sql
SELECT
name,
audience,
issuer,
jwks_url,
roles_claim
FROM clickhouse.services.jwt_providers
WHERE service_id = '{{ service_id }}' -- required
AND jwt_provider_name = '{{ jwt_provider_name }}' -- required
AND organization_id = '{{ organization_id }}' -- required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
<TabItem value="list">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Returns the JWT authentication providers configured on the service. A service has at most 5 providers.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist or is not visible to the caller.

```sql
SELECT
name,
audience,
issuer,
jwks_url,
roles_claim
FROM clickhouse.services.jwt_providers
WHERE service_id = '{{ service_id }}' -- required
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Adds a JWT authentication provider to the service. Users can then connect to the service with a JWT issued by the provider; they are signed in as the `default` user and receive the roles listed in the roles claim. The JWKS URL is fetched and validated before the provider is saved. If the service already has a provider with this name and the same configuration, the request succeeds without changing it, so it is safe to retry.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid field values, the JWKS URL is unreachable or does not return a key set with a supported signing key, or the service already has 5 providers.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist or is not visible to the caller.&lt;br /&gt;- 409: the service already has a provider with this name and a different configuration.

```sql
INSERT INTO clickhouse.services.jwt_providers (
name,
issuer,
audience,
jwks_url,
roles_claim,
service_id,
organization_id
)
SELECT 
'{{ name }}' /* required */,
'{{ issuer }}' /* required */,
'{{ audience }}' /* required */,
'{{ jwks_url }}' /* required */,
'{{ roles_claim }}',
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
- name: jwt_providers
  props:
    - name: service_id
      value: "{{ service_id }}"
      description: Required parameter for the jwt_providers resource.
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the jwt_providers resource.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: \`cloud\`, \`clickhouse\`, \`ch\`, \`internal\`, \`system\`, \`default\`.
    - name: issuer
      value: "{{ issuer }}"
      description: |
        Expected \`iss\` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.
    - name: audience
      value: "{{ audience }}"
      description: |
        Expected \`aud\` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.
    - name: jwks_url
      value: "{{ jwks_url }}"
      description: |
        Public \`https://\` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.
    - name: roles_claim
      value: "{{ roles_claim }}"
      description: |
        Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (\`iss\`, \`sub\`, \`aud\`, \`exp\`, \`nbf\`, \`iat\`, \`jti\`). Omit to configure no roles claim.
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Replaces the configuration of a JWT authentication provider. The JWKS URL is fetched and validated before the change is saved.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name or field values, or the JWKS URL is unreachable or does not return a key set with a supported signing key.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.

```sql
REPLACE clickhouse.services.jwt_providers
SET 
issuer = '{{ issuer }}',
audience = '{{ audience }}',
jwks_url = '{{ jwks_url }}',
roles_claim = '{{ roles_claim }}'
WHERE 
service_id = '{{ service_id }}' --required
AND jwt_provider_name = '{{ jwt_provider_name }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
AND issuer = '{{ issuer }}' --required
AND audience = '{{ audience }}' --required
AND jwks_url = '{{ jwks_url }}' --required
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

**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. &lt;br /&gt;&lt;br /&gt; Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.&lt;br /&gt;&lt;br /&gt;Errors:&lt;br /&gt;- 400: invalid provider name.&lt;br /&gt;- 401: missing, invalid, or disabled API key.&lt;br /&gt;- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).&lt;br /&gt;- 404: service does not exist, is not visible to the caller, or has no provider with this name.

```sql
DELETE FROM clickhouse.services.jwt_providers
WHERE service_id = '{{ service_id }}' --required
AND jwt_provider_name = '{{ jwt_provider_name }}' --required
AND organization_id = '{{ organization_id }}' --required unless CLICKHOUSE_ORG_ID is set
;
```
</TabItem>
</Tabs>
