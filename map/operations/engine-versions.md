<!-- Generated file — do not edit; regenerated with the SDK. -->

# EngineVersions — operations

Accessor: `client.engineVersions` · Source: `src/resources/engine-versions.ts` · 1 operation · Request and error types: namespace `EngineVersions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mainframe-modernization`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listEngineVersions

- **Signature**: `listEngineVersions(request?: EngineVersions.ListEngineVersionsRequest, options?: RequestOptions): ApiPromise<ListEngineVersionsResponse, EngineVersions.ListEngineVersionsError>`
- **Wire**: `GET /engine-versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEngineVersionsResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `EngineVersions.ListEngineVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EngineVersions.ListEngineVersionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `engineType` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEngineVersionsResponse` | `listEngineVersionsResponseSchema` | `src/models/list-engine-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

