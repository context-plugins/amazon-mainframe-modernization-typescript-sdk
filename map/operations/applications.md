<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 23 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mainframe-modernization`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelBatchJobExecution

- **Signature**: `cancelBatchJobExecution(request: Applications.CancelBatchJobExecutionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.CancelBatchJobExecutionError>`
- **Wire**: `POST /applications/{applicationId}/batch-job-executions/{executionId}/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.CancelBatchJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CancelBatchJobExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `executionId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsBatchJobExecutionsCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsBatchJobExecutionsCancelRequest` | `applicationsBatchJobExecutionsCancelRequestSchema` | `src/models/applications-batch-job-executions-cancel-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createApplication

- **Signature**: `createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError>`
- **Wire**: `POST /applications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApplicationResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequest` | `applicationsRequestSchema` | `src/models/applications-request.ts` |
| `CreateApplicationResponse` | `createApplicationResponseSchema` | `src/models/create-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createDataSetImportTask

- **Signature**: `createDataSetImportTask(request: Applications.CreateDataSetImportTaskRequest, options?: RequestOptions): ApiPromise<CreateDataSetImportTaskResponse, Applications.CreateDataSetImportTaskError>`
- **Wire**: `POST /applications/{applicationId}/dataset-import-task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataSetImportTaskResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.CreateDataSetImportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateDataSetImportTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsDatasetImportTaskRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsDatasetImportTaskRequest` | `applicationsDatasetImportTaskRequestSchema` | `src/models/applications-dataset-import-task-request.ts` |
| `CreateDataSetImportTaskResponse` | `createDataSetImportTaskResponseSchema` | `src/models/create-data-set-import-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createDeployment

- **Signature**: `createDeployment(request: Applications.CreateDeploymentRequest, options?: RequestOptions): ApiPromise<CreateDeploymentResponse, Applications.CreateDeploymentError>`
- **Wire**: `POST /applications/{applicationId}/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeploymentResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.CreateDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateDeploymentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsDeploymentsRequest` | `applicationsDeploymentsRequestSchema` | `src/models/applications-deployments-request.ts` |
| `CreateDeploymentResponse` | `createDeploymentResponseSchema` | `src/models/create-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteApplication

- **Signature**: `deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError>`
- **Wire**: `DELETE /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteApplicationFromEnvironment

- **Signature**: `deleteApplicationFromEnvironment(request: Applications.DeleteApplicationFromEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationFromEnvironmentError>`
- **Wire**: `DELETE /applications/{applicationId}/environment/{environmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.DeleteApplicationFromEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationFromEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `environmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getApplication

- **Signature**: `getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise<GetApplicationResponse, Applications.GetApplicationError>`
- **Wire**: `GET /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationResponse` | `getApplicationResponseSchema` | `src/models/get-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getApplicationVersion

- **Signature**: `getApplicationVersion(request: Applications.GetApplicationVersionRequest, options?: RequestOptions): ApiPromise<GetApplicationVersionResponse, Applications.GetApplicationVersionError>`
- **Wire**: `GET /applications/{applicationId}/versions/{applicationVersion}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationVersionResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetApplicationVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApplicationVersionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `applicationVersion` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationVersionResponse` | `getApplicationVersionResponseSchema` | `src/models/get-application-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBatchJobExecution

- **Signature**: `getBatchJobExecution(request: Applications.GetBatchJobExecutionRequest, options?: RequestOptions): ApiPromise<GetBatchJobExecutionResponse, Applications.GetBatchJobExecutionError>`
- **Wire**: `GET /applications/{applicationId}/batch-job-executions/{executionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBatchJobExecutionResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetBatchJobExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetBatchJobExecutionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `executionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBatchJobExecutionResponse` | `getBatchJobExecutionResponseSchema` | `src/models/get-batch-job-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDataSetDetails

- **Signature**: `getDataSetDetails(request: Applications.GetDataSetDetailsRequest, options?: RequestOptions): ApiPromise<GetDataSetDetailsResponse, Applications.GetDataSetDetailsError>`
- **Wire**: `GET /applications/{applicationId}/datasets/{dataSetName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSetDetailsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetDataSetDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"executionTimeoutException"` [504] `ExecutionTimeoutException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetDataSetDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `dataSetName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSetDetailsResponse` | `getDataSetDetailsResponseSchema` | `src/models/get-data-set-details-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExecutionTimeoutException` | `executionTimeoutExceptionSchema` | `src/models/execution-timeout-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDataSetImportTask

- **Signature**: `getDataSetImportTask(request: Applications.GetDataSetImportTaskRequest, options?: RequestOptions): ApiPromise<GetDataSetImportTaskResponse, Applications.GetDataSetImportTaskError>`
- **Wire**: `GET /applications/{applicationId}/dataset-import-tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSetImportTaskResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetDataSetImportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetDataSetImportTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSetImportTaskResponse` | `getDataSetImportTaskResponseSchema` | `src/models/get-data-set-import-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDeployment

- **Signature**: `getDeployment(request: Applications.GetDeploymentRequest, options?: RequestOptions): ApiPromise<GetDeploymentResponse, Applications.GetDeploymentError>`
- **Wire**: `GET /applications/{applicationId}/deployments/{deploymentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeploymentResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.GetDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetDeploymentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `deploymentId` | `path` | `string` | yes |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeploymentResponse` | `getDeploymentResponseSchema` | `src/models/get-deployment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listApplicationVersions

- **Signature**: `listApplicationVersions(request: Applications.ListApplicationVersionsRequest, options?: RequestOptions): ApiPromise<ListApplicationVersionsResponse, Applications.ListApplicationVersionsError>`
- **Wire**: `GET /applications/{applicationId}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationVersionsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListApplicationVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationVersionsResponse` | `listApplicationVersionsResponseSchema` | `src/models/list-application-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listApplications

- **Signature**: `listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError>`
- **Wire**: `GET /applications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `names` | `query` | `string[]` | no |
| `environmentId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationsResponse` | `listApplicationsResponseSchema` | `src/models/list-applications-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBatchJobDefinitions

- **Signature**: `listBatchJobDefinitions(request: Applications.ListBatchJobDefinitionsRequest, options?: RequestOptions): ApiPromise<ListBatchJobDefinitionsResponse, Applications.ListBatchJobDefinitionsError>`
- **Wire**: `GET /applications/{applicationId}/batch-job-definitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBatchJobDefinitionsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListBatchJobDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListBatchJobDefinitionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `prefix` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBatchJobDefinitionsResponse` | `listBatchJobDefinitionsResponseSchema` | `src/models/list-batch-job-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBatchJobExecutions

- **Signature**: `listBatchJobExecutions(request: Applications.ListBatchJobExecutionsRequest, options?: RequestOptions): ApiPromise<ListBatchJobExecutionsResponse, Applications.ListBatchJobExecutionsError>`
- **Wire**: `GET /applications/{applicationId}/batch-job-executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBatchJobExecutionsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListBatchJobExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListBatchJobExecutionsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `executionIds` | `query` | `string[]` | no |
| `jobName` | `query` | `string` | no |
| `status` | `query` | `string` | no |
| `startedAfter` | `query` | `Date` (date-time) | no |
| `startedBefore` | `query` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBatchJobExecutionsResponse` | `listBatchJobExecutionsResponseSchema` | `src/models/list-batch-job-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataSetImportHistory

- **Signature**: `listDataSetImportHistory(request: Applications.ListDataSetImportHistoryRequest, options?: RequestOptions): ApiPromise<ListDataSetImportHistoryResponse, Applications.ListDataSetImportHistoryError>`
- **Wire**: `GET /applications/{applicationId}/dataset-import-tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSetImportHistoryResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListDataSetImportHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListDataSetImportHistoryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSetImportHistoryResponse` | `listDataSetImportHistoryResponseSchema` | `src/models/list-data-set-import-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataSets

- **Signature**: `listDataSets(request: Applications.ListDataSetsRequest, options?: RequestOptions): ApiPromise<ListDataSetsResponse, Applications.ListDataSetsError>`
- **Wire**: `GET /applications/{applicationId}/datasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSetsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListDataSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"executionTimeoutException"` [504] `ExecutionTimeoutException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListDataSetsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `prefix` | `query` | `string` | no |
| `nameFilter` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSetsResponse` | `listDataSetsResponseSchema` | `src/models/list-data-sets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ExecutionTimeoutException` | `executionTimeoutExceptionSchema` | `src/models/execution-timeout-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDeployments

- **Signature**: `listDeployments(request: Applications.ListDeploymentsRequest, options?: RequestOptions): ApiPromise<ListDeploymentsResponse, Applications.ListDeploymentsError>`
- **Wire**: `GET /applications/{applicationId}/deployments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDeploymentsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.ListDeploymentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListDeploymentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDeploymentsResponse` | `listDeploymentsResponseSchema` | `src/models/list-deployments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startApplication

- **Signature**: `startApplication(request: Applications.StartApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.StartApplicationError>`
- **Wire**: `POST /applications/{applicationId}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.StartApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.StartApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startBatchJob

- **Signature**: `startBatchJob(request: Applications.StartBatchJobRequest, options?: RequestOptions): ApiPromise<StartBatchJobResponse, Applications.StartBatchJobError>`
- **Wire**: `POST /applications/{applicationId}/batch-job`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartBatchJobResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.StartBatchJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.StartBatchJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsBatchJobRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsBatchJobRequest` | `applicationsBatchJobRequestSchema` | `src/models/applications-batch-job-request.ts` |
| `StartBatchJobResponse` | `startBatchJobResponseSchema` | `src/models/start-batch-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopApplication

- **Signature**: `stopApplication(request: Applications.StopApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.StopApplicationError>`
- **Wire**: `POST /applications/{applicationId}/stop`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.StopApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.StopApplicationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsStopRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsStopRequest` | `applicationsStopRequestSchema` | `src/models/applications-stop-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateApplication

- **Signature**: `updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise<UpdateApplicationResponse, Applications.UpdateApplicationError>`
- **Wire**: `PATCH /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApplicationResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Applications.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UpdateApplicationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsRequestUpdateApplication` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequestUpdateApplication` | `applicationsRequestUpdateApplicationSchema` | `src/models/applications-request-update-application.ts` |
| `UpdateApplicationResponse` | `updateApplicationResponseSchema` | `src/models/update-application-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

