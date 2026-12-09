# Reference

> Source: [AmazonMainframeModernizationClient](src/client.ts)

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>cancelBatchJobExecution(request: Applications.CancelBatchJobExecutionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.CancelBatchJobExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the running of a specific batch job execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.cancelBatchJobExecution({
    applicationId: "some example string",
    executionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.CancelBatchJobExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .cancelBatchJobExecution({ applicationId: "some example string", executionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>executionId</code> | <code>string</code> | The unique identifier of the batch job execution. |
| <code>body?</code> | <code>[ApplicationsBatchJobExecutionsCancelRequest](src/models/applications-batch-job-executions-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.cancelBatchJobExecution(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.CancelBatchJobExecutionError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.cancelBatchJobExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.CancelBatchJobExecutionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new application with given parameters. Requires an existing runtime environment and application definition file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createApplication();
  // TODO: Handle 'response' of type CreateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApplicationsRequest](src/models/applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createApplication(request)`

- **OnSuccess**: <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: throws <code>[Applications.CreateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code>, with `result.value` of type <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDataSetImportTask(request: Applications.CreateDataSetImportTaskRequest, options?: RequestOptions): ApiPromise&lt;CreateDataSetImportTaskResponse, Applications.CreateDataSetImportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a data set import task for a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createDataSetImportTask({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type CreateDataSetImportTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateDataSetImportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .createDataSetImportTask({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataSetImportTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application for which you want to import data sets. |
| <code>body?</code> | <code>[ApplicationsDatasetImportTaskRequest](src/models/applications-dataset-import-task-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createDataSetImportTask(request)`

- **OnSuccess**: <code>[CreateDataSetImportTaskResponse](src/models/create-data-set-import-task-response.ts)</code>
- **OnError**: throws <code>[Applications.CreateDataSetImportTaskError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createDataSetImportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataSetImportTaskResponse, Applications.CreateDataSetImportTaskError&gt;</code>, with `result.value` of type <code>[CreateDataSetImportTaskResponse](src/models/create-data-set-import-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDeployment(request: Applications.CreateDeploymentRequest, options?: RequestOptions): ApiPromise&lt;CreateDeploymentResponse, Applications.CreateDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and starts a deployment to deploy an application into a runtime environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createDeployment({ applicationId: "some example string" });
  // TODO: Handle 'response' of type CreateDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .createDeployment({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The application identifier. |
| <code>body?</code> | <code>[ApplicationsDeploymentsRequest](src/models/applications-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createDeployment(request)`

- **OnSuccess**: <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: throws <code>[Applications.CreateDeploymentError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeploymentResponse, Applications.CreateDeploymentError&gt;</code>, with `result.value` of type <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific application. You cannot delete a running application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .deleteApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DeleteApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplicationFromEnvironment(request: Applications.DeleteApplicationFromEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationFromEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific application from the specific runtime environment where it was previously deployed. You cannot delete a runtime environment using DeleteEnvironment if any application has ever been deployed to it. This API removes the association of the application with the runtime environment so you can delete the environment smoothly.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplicationFromEnvironment({
    applicationId: "some example string",
    environmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationFromEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .deleteApplicationFromEnvironment({
    applicationId: "some example string",
    environmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to delete. |
| <code>environmentId</code> | <code>string</code> | The unique identifier of the runtime environment where the application was previously deployed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplicationFromEnvironment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DeleteApplicationFromEnvironmentError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplicationFromEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationFromEnvironmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise&lt;GetApplicationResponse, Applications.GetApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the details of a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type GetApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The identifier of the application. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApplication(request)`

- **OnSuccess**: <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: throws <code>[Applications.GetApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApplicationResponse, Applications.GetApplicationError&gt;</code>, with `result.value` of type <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplicationVersion(request: Applications.GetApplicationVersionRequest, options?: RequestOptions): ApiPromise&lt;GetApplicationVersionResponse, Applications.GetApplicationVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about a specific version of a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApplicationVersion({
    applicationId: "some example string",
    applicationVersion: 1,
  });
  // TODO: Handle 'response' of type GetApplicationVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApplicationVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getApplicationVersion({ applicationId: "some example string", applicationVersion: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApplicationVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>applicationVersion</code> | <code>number</code> | The specific version of the application. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApplicationVersion(request)`

- **OnSuccess**: <code>[GetApplicationVersionResponse](src/models/get-application-version-response.ts)</code>
- **OnError**: throws <code>[Applications.GetApplicationVersionError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApplicationVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApplicationVersionResponse, Applications.GetApplicationVersionError&gt;</code>, with `result.value` of type <code>[GetApplicationVersionResponse](src/models/get-application-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBatchJobExecution(request: Applications.GetBatchJobExecutionRequest, options?: RequestOptions): ApiPromise&lt;GetBatchJobExecutionResponse, Applications.GetBatchJobExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a specific batch job execution for a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getBatchJobExecution({
    applicationId: "some example string",
    executionId: "some example string",
  });
  // TODO: Handle 'response' of type GetBatchJobExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetBatchJobExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getBatchJobExecution({ applicationId: "some example string", executionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBatchJobExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The identifier of the application. |
| <code>executionId</code> | <code>string</code> | The unique identifier of the batch job execution. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getBatchJobExecution(request)`

- **OnSuccess**: <code>[GetBatchJobExecutionResponse](src/models/get-batch-job-execution-response.ts)</code>
- **OnError**: throws <code>[Applications.GetBatchJobExecutionError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getBatchJobExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBatchJobExecutionResponse, Applications.GetBatchJobExecutionError&gt;</code>, with `result.value` of type <code>[GetBatchJobExecutionResponse](src/models/get-batch-job-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSetDetails(request: Applications.GetDataSetDetailsRequest, options?: RequestOptions): ApiPromise&lt;GetDataSetDetailsResponse, Applications.GetDataSetDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the details of a specific data set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getDataSetDetails({
    applicationId: "some example string",
    dataSetName: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSetDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetDataSetDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getDataSetDetails({ applicationId: "some example string", dataSetName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSetDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application that this data set is associated with. |
| <code>dataSetName</code> | <code>string</code> | The name of the data set. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getDataSetDetails(request)`

- **OnSuccess**: <code>[GetDataSetDetailsResponse](src/models/get-data-set-details-response.ts)</code>
- **OnError**: throws <code>[Applications.GetDataSetDetailsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getDataSetDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSetDetailsResponse, Applications.GetDataSetDetailsError&gt;</code>, with `result.value` of type <code>[GetDataSetDetailsResponse](src/models/get-data-set-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSetImportTask(request: Applications.GetDataSetImportTaskRequest, options?: RequestOptions): ApiPromise&lt;GetDataSetImportTaskResponse, Applications.GetDataSetImportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of a data set import task initiated with the CreateDataSetImportTask operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getDataSetImportTask({
    applicationId: "some example string",
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSetImportTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetDataSetImportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getDataSetImportTask({ applicationId: "some example string", taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSetImportTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The application identifier. |
| <code>taskId</code> | <code>string</code> | The task identifier returned by the CreateDataSetImportTask operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getDataSetImportTask(request)`

- **OnSuccess**: <code>[GetDataSetImportTaskResponse](src/models/get-data-set-import-task-response.ts)</code>
- **OnError**: throws <code>[Applications.GetDataSetImportTaskError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getDataSetImportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSetImportTaskResponse, Applications.GetDataSetImportTaskError&gt;</code>, with `result.value` of type <code>[GetDataSetImportTaskResponse](src/models/get-data-set-import-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeployment(request: Applications.GetDeploymentRequest, options?: RequestOptions): ApiPromise&lt;GetDeploymentResponse, Applications.GetDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details of a specific deployment with a given deployment identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getDeployment({
    deploymentId: "some example string",
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getDeployment({ deploymentId: "some example string", applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deploymentId</code> | <code>string</code> | The unique identifier for the deployment. |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getDeployment(request)`

- **OnSuccess**: <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: throws <code>[Applications.GetDeploymentError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeploymentResponse, Applications.GetDeploymentError&gt;</code>, with `result.value` of type <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplicationVersions(request: Applications.ListApplicationVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationVersionsResponse, Applications.ListApplicationVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the application versions for a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplicationVersions({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type ListApplicationVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .listApplicationVersions({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of application versions to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplicationVersions(request)`

- **OnSuccess**: <code>[ListApplicationVersionsResponse](src/models/list-application-versions-response.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationVersionsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplicationVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationVersionsResponse, Applications.ListApplicationVersionsError&gt;</code>, with `result.value` of type <code>[ListApplicationVersionsResponse](src/models/list-application-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the applications associated with a specific Amazon Web Services account. You can provide the unique identifier of a specific runtime environment in a query parameter to see all applications associated with that environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplications();
  // TODO: Handle 'response' of type ListApplicationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token to control the number of applications displayed in the list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of applications to return. |
| <code>names?</code> | <code>string[]</code> | The names of the applications. |
| <code>environmentId?</code> | <code>string</code> | The unique identifier of the runtime environment where the applications are deployed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBatchJobDefinitions(request: Applications.ListBatchJobDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListBatchJobDefinitionsResponse, Applications.ListBatchJobDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the available batch job definitions based on the batch job resources uploaded during the application creation. You can use the batch job definitions in the list to start a batch job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listBatchJobDefinitions({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type ListBatchJobDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListBatchJobDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .listBatchJobDefinitions({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBatchJobDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The identifier of the application. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of batch job definitions to return. |
| <code>prefix?</code> | <code>string</code> | If the batch job definition is a FileBatchJobDefinition, the prefix allows you to search on the file names of FileBatchJobDefinitions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listBatchJobDefinitions(request)`

- **OnSuccess**: <code>[ListBatchJobDefinitionsResponse](src/models/list-batch-job-definitions-response.ts)</code>
- **OnError**: throws <code>[Applications.ListBatchJobDefinitionsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listBatchJobDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBatchJobDefinitionsResponse, Applications.ListBatchJobDefinitionsError&gt;</code>, with `result.value` of type <code>[ListBatchJobDefinitionsResponse](src/models/list-batch-job-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBatchJobExecutions(request: Applications.ListBatchJobExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListBatchJobExecutionsResponse, Applications.ListBatchJobExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists historical, current, and scheduled batch job executions for a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listBatchJobExecutions({ applicationId: "some example string" });
  // TODO: Handle 'response' of type ListBatchJobExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListBatchJobExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .listBatchJobExecutions({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBatchJobExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>nextToken?</code> | <code>string</code> | A pagination token to control the number of batch job executions displayed in the list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of batch job executions to return. |
| <code>executionIds?</code> | <code>string[]</code> | The unique identifier of each batch job execution. |
| <code>jobName?</code> | <code>string</code> | The name of each batch job execution. |
| <code>status?</code> | <code>string</code> | The status of the batch job executions. |
| <code>startedAfter?</code> | <code>Date</code> (date-time) | The time after which the batch job executions started. |
| <code>startedBefore?</code> | <code>Date</code> (date-time) | The time before the batch job executions started. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listBatchJobExecutions(request)`

- **OnSuccess**: <code>[ListBatchJobExecutionsResponse](src/models/list-batch-job-executions-response.ts)</code>
- **OnError**: throws <code>[Applications.ListBatchJobExecutionsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listBatchJobExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBatchJobExecutionsResponse, Applications.ListBatchJobExecutionsError&gt;</code>, with `result.value` of type <code>[ListBatchJobExecutionsResponse](src/models/list-batch-job-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSetImportHistory(request: Applications.ListDataSetImportHistoryRequest, options?: RequestOptions): ApiPromise&lt;ListDataSetImportHistoryResponse, Applications.ListDataSetImportHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the data set imports for the specified application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listDataSetImportHistory({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type ListDataSetImportHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListDataSetImportHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .listDataSetImportHistory({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSetImportHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listDataSetImportHistory(request)`

- **OnSuccess**: <code>[ListDataSetImportHistoryResponse](src/models/list-data-set-import-history-response.ts)</code>
- **OnError**: throws <code>[Applications.ListDataSetImportHistoryError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listDataSetImportHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSetImportHistoryResponse, Applications.ListDataSetImportHistoryError&gt;</code>, with `result.value` of type <code>[ListDataSetImportHistoryResponse](src/models/list-data-set-import-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSets(request: Applications.ListDataSetsRequest, options?: RequestOptions): ApiPromise&lt;ListDataSetsResponse, Applications.ListDataSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the data sets imported for a specific application. In Amazon Web Services Mainframe Modernization, data sets are associated with applications deployed on runtime environments. This is known as importing data sets. Currently, Amazon Web Services Mainframe Modernization can import data sets into catalogs using CreateDataSetImportTask.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listDataSets({ applicationId: "some example string" });
  // TODO: Handle 'response' of type ListDataSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListDataSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listDataSets({ applicationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application for which you want to list the associated data sets. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects to return. |
| <code>prefix?</code> | <code>string</code> | The prefix of the data set name, which you can use to filter the list of data sets. |
| <code>nameFilter?</code> | <code>string</code> | Filter dataset name matching the specified pattern. Can use * and % as wild cards. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listDataSets(request)`

- **OnSuccess**: <code>[ListDataSetsResponse](src/models/list-data-sets-response.ts)</code>
- **OnError**: throws <code>[Applications.ListDataSetsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listDataSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSetsResponse, Applications.ListDataSetsError&gt;</code>, with `result.value` of type <code>[ListDataSetsResponse](src/models/list-data-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeployments(request: Applications.ListDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ListDeploymentsResponse, Applications.ListDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all deployments of a specific application. A deployment is a combination of a specific application and a specific version of that application. Each deployment is mapped to a particular application version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listDeployments({ applicationId: "some example string" });
  // TODO: Handle 'response' of type ListDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .listDeployments({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The application identifier. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listDeployments(request)`

- **OnSuccess**: <code>[ListDeploymentsResponse](src/models/list-deployments-response.ts)</code>
- **OnError**: throws <code>[Applications.ListDeploymentsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDeploymentsResponse, Applications.ListDeploymentsError&gt;</code>, with `result.value` of type <code>[ListDeploymentsResponse](src/models/list-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startApplication(request: Applications.StartApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.StartApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an application that is currently stopped.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.startApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.StartApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .startApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.startApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.StartApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.startApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.StartApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startBatchJob(request: Applications.StartBatchJobRequest, options?: RequestOptions): ApiPromise&lt;StartBatchJobResponse, Applications.StartBatchJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a batch job and returns the unique identifier of this execution of the batch job. The associated application must be running in order to start the batch job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.startBatchJob({ applicationId: "some example string" });
  // TODO: Handle 'response' of type StartBatchJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.StartBatchJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .startBatchJob({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartBatchJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application associated with this batch job. |
| <code>body?</code> | <code>[ApplicationsBatchJobRequest](src/models/applications-batch-job-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.startBatchJob(request)`

- **OnSuccess**: <code>[StartBatchJobResponse](src/models/start-batch-job-response.ts)</code>
- **OnError**: throws <code>[Applications.StartBatchJobError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.startBatchJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartBatchJobResponse, Applications.StartBatchJobError&gt;</code>, with `result.value` of type <code>[StartBatchJobResponse](src/models/start-batch-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopApplication(request: Applications.StopApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.StopApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.stopApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.StopApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .stopApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to stop. |
| <code>body?</code> | <code>[ApplicationsStopRequest](src/models/applications-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.stopApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.StopApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.stopApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.StopApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise&lt;UpdateApplicationResponse, Applications.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an application and creates a new version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.updateApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type UpdateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .updateApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to update. |
| <code>body?</code> | <code>[ApplicationsRequestUpdateApplication](src/models/applications-request-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.updateApplication(request)`

- **OnSuccess**: <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: throws <code>[Applications.UpdateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApplicationResponse, Applications.UpdateApplicationError&gt;</code>, with `result.value` of type <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EngineVersions

> Source: [EngineVersions](src/resources/engine-versions.ts)

<details>
<summary><code>listEngineVersions(request?: EngineVersions.ListEngineVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListEngineVersionsResponse, EngineVersions.ListEngineVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the available engine versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.engineVersions.listEngineVersions();
  // TODO: Handle 'response' of type ListEngineVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type EngineVersions.ListEngineVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.engineVersions.listEngineVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEngineVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>engineType?</code> | <code>string</code> | The type of target platform. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.engineVersions.listEngineVersions(request)`

- **OnSuccess**: <code>[ListEngineVersionsResponse](src/models/list-engine-versions-response.ts)</code>
- **OnError**: throws <code>[EngineVersions.ListEngineVersionsError](src/resources/engine-versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.engineVersions.listEngineVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEngineVersionsResponse, EngineVersions.ListEngineVersionsError&gt;</code>, with `result.value` of type <code>[ListEngineVersionsResponse](src/models/list-engine-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Environments

> Source: [Environments](src/resources/environments.ts)

<details>
<summary><code>createEnvironment(request?: Environments.CreateEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;CreateEnvironmentResponse, Environments.CreateEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a runtime environment for a given runtime engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.createEnvironment();
  // TODO: Handle 'response' of type CreateEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.CreateEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments.createEnvironment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EnvironmentsRequest](src/models/environments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.createEnvironment(request)`

- **OnSuccess**: <code>[CreateEnvironmentResponse](src/models/create-environment-response.ts)</code>
- **OnError**: throws <code>[Environments.CreateEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.createEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnvironmentResponse, Environments.CreateEnvironmentError&gt;</code>, with `result.value` of type <code>[CreateEnvironmentResponse](src/models/create-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplicationFromEnvironment2(request: Environments.DeleteApplicationFromEnvironment2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Environments.DeleteApplicationFromEnvironment2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific application from the specific runtime environment where it was previously deployed. You cannot delete a runtime environment using DeleteEnvironment if any application has ever been deployed to it. This API removes the association of the application with the runtime environment so you can delete the environment smoothly.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.deleteApplicationFromEnvironment2({
    applicationId: "some example string",
    environmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Environments.DeleteApplicationFromEnvironment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .deleteApplicationFromEnvironment2({
    applicationId: "some example string",
    environmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application you want to delete. |
| <code>environmentId</code> | <code>string</code> | The unique identifier of the runtime environment where the application was previously deployed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.deleteApplicationFromEnvironment2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Environments.DeleteApplicationFromEnvironment2Error](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.deleteApplicationFromEnvironment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Environments.DeleteApplicationFromEnvironment2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEnvironment(request: Environments.DeleteEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Environments.DeleteEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific runtime environment. The environment cannot contain deployed applications. If it does, you must delete those applications before you delete the environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.deleteEnvironment({ environmentId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Environments.DeleteEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .deleteEnvironment({ environmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>environmentId</code> | <code>string</code> | The unique identifier of the runtime environment you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.deleteEnvironment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Environments.DeleteEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.deleteEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Environments.DeleteEnvironmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnvironment(request: Environments.GetEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;GetEnvironmentResponse, Environments.GetEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a specific runtime environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.getEnvironment({ environmentId: "some example string" });
  // TODO: Handle 'response' of type GetEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.GetEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .getEnvironment({ environmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>environmentId</code> | <code>string</code> | The unique identifier of the runtime environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.getEnvironment(request)`

- **OnSuccess**: <code>[GetEnvironmentResponse](src/models/get-environment-response.ts)</code>
- **OnError**: throws <code>[Environments.GetEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.getEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnvironmentResponse, Environments.GetEnvironmentError&gt;</code>, with `result.value` of type <code>[GetEnvironmentResponse](src/models/get-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnvironments(request?: Environments.ListEnvironmentsRequest, options?: RequestOptions): ApiPromise&lt;ListEnvironmentsResponse, Environments.ListEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the runtime environments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.listEnvironments();
  // TODO: Handle 'response' of type ListEnvironmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.ListEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments.listEnvironments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnvironmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token to control the number of runtime environments displayed in the list. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of runtime environments to return. |
| <code>names?</code> | <code>string[]</code> | The names of the runtime environments. Must be unique within the account. |
| <code>engineType?</code> | <code>string</code> | The engine type for the runtime environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.listEnvironments(request)`

- **OnSuccess**: <code>[ListEnvironmentsResponse](src/models/list-environments-response.ts)</code>
- **OnError**: throws <code>[Environments.ListEnvironmentsError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.listEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnvironmentsResponse, Environments.ListEnvironmentsError&gt;</code>, with `result.value` of type <code>[ListEnvironmentsResponse](src/models/list-environments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnvironment(request: Environments.UpdateEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateEnvironmentResponse, Environments.UpdateEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration details for a specific runtime environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.updateEnvironment({ environmentId: "some example string" });
  // TODO: Handle 'response' of type UpdateEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.UpdateEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .updateEnvironment({ environmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>environmentId</code> | <code>string</code> | The unique identifier of the runtime environment that you want to update. |
| <code>body?</code> | <code>[EnvironmentsRequestUpdateEnvironment](src/models/environments-request-update-environment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.updateEnvironment(request)`

- **OnSuccess**: <code>[UpdateEnvironmentResponse](src/models/update-environment-response.ts)</code>
- **OnError**: throws <code>[Environments.UpdateEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.updateEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnvironmentResponse, Environments.UpdateEnvironmentError&gt;</code>, with `result.value` of type <code>[UpdateEnvironmentResponse](src/models/update-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createDataSetExportTask(request: Operations.CreateDataSetExportTaskRequest, options?: RequestOptions): ApiPromise&lt;CreateDataSetExportTaskResponse, Operations.CreateDataSetExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a data set export task for a specific application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createDataSetExportTask({ applicationId: "some example string" });
  // TODO: Handle 'response' of type CreateDataSetExportTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateDataSetExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createDataSetExportTask({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataSetExportTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application for which you want to export data sets. |
| <code>body?</code> | <code>[ApplicationsDatasetExportTaskRequest](src/models/applications-dataset-export-task-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createDataSetExportTask(request)`

- **OnSuccess**: <code>[CreateDataSetExportTaskResponse](src/models/create-data-set-export-task-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateDataSetExportTaskError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createDataSetExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataSetExportTaskResponse, Operations.CreateDataSetExportTaskError&gt;</code>, with `result.value` of type <code>[CreateDataSetExportTaskResponse](src/models/create-data-set-export-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataSetExportTask(request: Operations.GetDataSetExportTaskRequest, options?: RequestOptions): ApiPromise&lt;GetDataSetExportTaskResponse, Operations.GetDataSetExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of a data set import task initiated with the CreateDataSetExportTask operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getDataSetExportTask({
    applicationId: "some example string",
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type GetDataSetExportTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDataSetExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDataSetExportTask({ applicationId: "some example string", taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataSetExportTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The application identifier. |
| <code>taskId</code> | <code>string</code> | The task identifier returned by the CreateDataSetExportTask operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDataSetExportTask(request)`

- **OnSuccess**: <code>[GetDataSetExportTaskResponse](src/models/get-data-set-export-task-response.ts)</code>
- **OnError**: throws <code>[Operations.GetDataSetExportTaskError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDataSetExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataSetExportTaskResponse, Operations.GetDataSetExportTaskError&gt;</code>, with `result.value` of type <code>[GetDataSetExportTaskResponse](src/models/get-data-set-export-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBatchJobRestartPoints(request: Operations.ListBatchJobRestartPointsRequest, options?: RequestOptions): ApiPromise&lt;ListBatchJobRestartPointsResponse, Operations.ListBatchJobRestartPointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the job steps for a JCL file to restart a batch job. This is only applicable for Micro Focus engine with versions 8.0.6 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listBatchJobRestartPoints({
    applicationId: "some example string",
    executionId: "some example string",
  });
  // TODO: Handle 'response' of type ListBatchJobRestartPointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBatchJobRestartPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBatchJobRestartPoints({ applicationId: "some example string", executionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBatchJobRestartPointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>executionId</code> | <code>string</code> | The unique identifier of the batch job execution. |
| <code>authSecretsManagerArn?</code> | <code>string</code> | The Amazon Web Services Secrets Manager containing user's credentials for authentication and authorization for List Batch Job Restart Points operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBatchJobRestartPoints(request)`

- **OnSuccess**: <code>[ListBatchJobRestartPointsResponse](src/models/list-batch-job-restart-points-response.ts)</code>
- **OnError**: throws <code>[Operations.ListBatchJobRestartPointsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBatchJobRestartPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBatchJobRestartPointsResponse, Operations.ListBatchJobRestartPointsError&gt;</code>, with `result.value` of type <code>[ListBatchJobRestartPointsResponse](src/models/list-batch-job-restart-points-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataSetExportHistory(request: Operations.ListDataSetExportHistoryRequest, options?: RequestOptions): ApiPromise&lt;ListDataSetExportHistoryResponse, Operations.ListDataSetExportHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the data set exports for the specified application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listDataSetExportHistory({ applicationId: "some example string" });
  // TODO: Handle 'response' of type ListDataSetExportHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDataSetExportHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDataSetExportHistory({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataSetExportHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The unique identifier of the application. |
| <code>nextToken?</code> | <code>string</code> | A pagination token returned from a previous call to this operation. This specifies the next item to return. To return to the beginning of the list, exclude this parameter. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of objects to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDataSetExportHistory(request)`

- **OnSuccess**: <code>[ListDataSetExportHistoryResponse](src/models/list-data-set-export-history-response.ts)</code>
- **OnError**: throws <code>[Operations.ListDataSetExportHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDataSetExportHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataSetExportHistoryResponse, Operations.ListDataSetExportHistoryError&gt;</code>, with `result.value` of type <code>[ListDataSetExportHistoryResponse](src/models/list-data-set-export-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SignedBiUrl

> Source: [SignedBiUrl](src/resources/signed-bi-url.ts)

<details>
<summary><code>getSignedBluinsightsUrl(options?: RequestOptions): ApiPromise&lt;GetSignedBluinsightsUrlResponse, SignedBiUrl.GetSignedBluinsightsUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a single sign-on URL that can be used to connect to AWS Blu Insights.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.signedBiUrl.getSignedBluinsightsUrl();
  // TODO: Handle 'response' of type GetSignedBluinsightsUrlResponse
} catch (err) {
  // TODO: Handle 'err' of type SignedBiUrl.GetSignedBluinsightsUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signedBiUrl.getSignedBluinsightsUrl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSignedBluinsightsUrlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signedBiUrl.getSignedBluinsightsUrl()`

- **OnSuccess**: <code>[GetSignedBluinsightsUrlResponse](src/models/get-signed-bluinsights-url-response.ts)</code>
- **OnError**: throws <code>[SignedBiUrl.GetSignedBluinsightsUrlError](src/resources/signed-bi-url.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signedBiUrl.getSignedBluinsightsUrl().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSignedBluinsightsUrlResponse, SignedBiUrl.GetSignedBluinsightsUrlError&gt;</code>, with `result.value` of type <code>[GetSignedBluinsightsUrlResponse](src/models/get-signed-bluinsights-url-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | The keys of the tags to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonMainframeModernizationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

