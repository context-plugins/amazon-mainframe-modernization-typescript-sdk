<!-- Generated file — do not edit; regenerated with the SDK. -->

# Environments — operations

Accessor: `client.environments` · Source: `src/resources/environments.ts` · 6 operations · Request and error types: namespace `Environments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mainframe-modernization`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnvironment

- **Signature**: `createEnvironment(request?: Environments.CreateEnvironmentRequest, options?: RequestOptions): ApiPromise<CreateEnvironmentResponse, Environments.CreateEnvironmentError>`
- **Wire**: `POST /environments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEnvironmentResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.CreateEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.CreateEnvironmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnvironmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnvironmentsRequest` | `environmentsRequestSchema` | `src/models/environments-request.ts` |
| `CreateEnvironmentResponse` | `createEnvironmentResponseSchema` | `src/models/create-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteApplicationFromEnvironment2

- **Signature**: `deleteApplicationFromEnvironment2(request: Environments.DeleteApplicationFromEnvironment2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Environments.DeleteApplicationFromEnvironment2Error>`
- **Wire**: `DELETE /applications/{applicationId}/environment/{environmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.DeleteApplicationFromEnvironment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.DeleteApplicationFromEnvironment2Request` (2):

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

### deleteEnvironment

- **Signature**: `deleteEnvironment(request: Environments.DeleteEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Environments.DeleteEnvironmentError>`
- **Wire**: `DELETE /environments/{environmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.DeleteEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.DeleteEnvironmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `environmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEnvironment

- **Signature**: `getEnvironment(request: Environments.GetEnvironmentRequest, options?: RequestOptions): ApiPromise<GetEnvironmentResponse, Environments.GetEnvironmentError>`
- **Wire**: `GET /environments/{environmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEnvironmentResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.GetEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.GetEnvironmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `environmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnvironmentResponse` | `getEnvironmentResponseSchema` | `src/models/get-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEnvironments

- **Signature**: `listEnvironments(request?: Environments.ListEnvironmentsRequest, options?: RequestOptions): ApiPromise<ListEnvironmentsResponse, Environments.ListEnvironmentsError>`
- **Wire**: `GET /environments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnvironmentsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.ListEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.ListEnvironmentsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `names` | `query` | `string[]` | no |
| `engineType` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnvironmentsResponse` | `listEnvironmentsResponseSchema` | `src/models/list-environments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEnvironment

- **Signature**: `updateEnvironment(request: Environments.UpdateEnvironmentRequest, options?: RequestOptions): ApiPromise<UpdateEnvironmentResponse, Environments.UpdateEnvironmentError>`
- **Wire**: `PATCH /environments/{environmentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEnvironmentResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `Environments.UpdateEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.UpdateEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `environmentId` | `path` | `string` | yes |
| `body` | `body` | `EnvironmentsRequestUpdateEnvironment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnvironmentsRequestUpdateEnvironment` | `environmentsRequestUpdateEnvironmentSchema` | `src/models/environments-request-update-environment.ts` |
| `UpdateEnvironmentResponse` | `updateEnvironmentResponseSchema` | `src/models/update-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

