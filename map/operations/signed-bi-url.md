<!-- Generated file — do not edit; regenerated with the SDK. -->

# SignedBiUrl — operations

Accessor: `client.signedBiUrl` · Source: `src/resources/signed-bi-url.ts` · 1 operation · Request and error types: namespace `SignedBiUrl`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mainframe-modernization`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSignedBluinsightsUrl

- **Signature**: `getSignedBluinsightsUrl(options?: RequestOptions): ApiPromise<GetSignedBluinsightsUrlResponse, SignedBiUrl.GetSignedBluinsightsUrlError>`
- **Wire**: `GET /signed-bi-url`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSignedBluinsightsUrlResponse`
- **Error**: `AmazonMainframeModernizationError` with `kind: "api"`, an instance of `SignedBiUrl.GetSignedBluinsightsUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSignedBluinsightsUrlResponse` | `getSignedBluinsightsUrlResponseSchema` | `src/models/get-signed-bluinsights-url-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

