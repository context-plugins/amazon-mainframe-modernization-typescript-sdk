<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 4 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mainframe-modernization`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataSetExportTask

- **Signature**: `createDataSetExportTask(request: Operations.CreateDataSetExportTaskRequest, options?: RequestOptions): ApiPromise<CreateDataSetExportTaskResponse, Operations.CreateDataSetExportTaskError>`
- **Wire**: `POST /applications/{applicationId}/dataset-export-task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataSetExportTaskResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Operations.CreateDataSetExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateDataSetExportTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsDatasetExportTaskRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsDatasetExportTaskRequest` | `applicationsDatasetExportTaskRequestSchema` | `src/models/applications-dataset-export-task-request.ts` |
| `CreateDataSetExportTaskResponse` | `createDataSetExportTaskResponseSchema` | `src/models/create-data-set-export-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDataSetExportTask

- **Signature**: `getDataSetExportTask(request: Operations.GetDataSetExportTaskRequest, options?: RequestOptions): ApiPromise<GetDataSetExportTaskResponse, Operations.GetDataSetExportTaskError>`
- **Wire**: `GET /applications/{applicationId}/dataset-export-tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDataSetExportTaskResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Operations.GetDataSetExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDataSetExportTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDataSetExportTaskResponse` | `getDataSetExportTaskResponseSchema` | `src/models/get-data-set-export-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBatchJobRestartPoints

- **Signature**: `listBatchJobRestartPoints(request: Operations.ListBatchJobRestartPointsRequest, options?: RequestOptions): ApiPromise<ListBatchJobRestartPointsResponse, Operations.ListBatchJobRestartPointsError>`
- **Wire**: `GET /applications/{applicationId}/batch-job-executions/{executionId}/steps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBatchJobRestartPointsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Operations.ListBatchJobRestartPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBatchJobRestartPointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `executionId` | `path` | `string` | yes |
| `authSecretsManagerArn` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBatchJobRestartPointsResponse` | `listBatchJobRestartPointsResponseSchema` | `src/models/list-batch-job-restart-points-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDataSetExportHistory

- **Signature**: `listDataSetExportHistory(request: Operations.ListDataSetExportHistoryRequest, options?: RequestOptions): ApiPromise<ListDataSetExportHistoryResponse, Operations.ListDataSetExportHistoryError>`
- **Wire**: `GET /applications/{applicationId}/dataset-export-tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataSetExportHistoryResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Operations.ListDataSetExportHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDataSetExportHistoryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataSetExportHistoryResponse` | `listDataSetExportHistoryResponseSchema` | `src/models/list-data-set-export-history-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

