import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  applicationsDatasetExportTaskRequestSchema,
  type ApplicationsDatasetExportTaskRequest,
} from "../models/applications-dataset-export-task-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDataSetExportTaskResponseSchema,
  type CreateDataSetExportTaskResponse,
} from "../models/create-data-set-export-task-response.js";
import {
  getDataSetExportTaskResponseSchema,
  type GetDataSetExportTaskResponse,
} from "../models/get-data-set-export-task-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listBatchJobRestartPointsResponseSchema,
  type ListBatchJobRestartPointsResponse,
} from "../models/list-batch-job-restart-points-response.js";
import {
  listDataSetExportHistoryResponseSchema,
  type ListDataSetExportHistoryResponse,
} from "../models/list-data-set-export-history-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Set Export Task
   *
   * @remarks
   * Starts a data set export task for a specific application.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateDataSetExportTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createDataSetExportTask(
    request: Operations.CreateDataSetExportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataSetExportTaskResponse, Operations.CreateDataSetExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-export-task"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsDatasetExportTaskRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataSetExportTaskResponseSchema },
        errorFactory: Operations.CreateDataSetExportTaskError,
      },
      options,
    );
  }

  /**
   * Get Data Set Export Task
   *
   * @remarks
   * Gets the status of a data set import task initiated with the CreateDataSetExportTask operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDataSetExportTaskError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDataSetExportTask(
    request: Operations.GetDataSetExportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSetExportTaskResponse, Operations.GetDataSetExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-export-tasks/{taskId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "taskId", value: request.taskId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSetExportTaskResponseSchema },
        errorFactory: Operations.GetDataSetExportTaskError,
      },
      options,
    );
  }

  /**
   * List Batch Job Restart Points
   *
   * @remarks
   * Lists all the job steps for a JCL file to restart a batch job. This is only applicable for
   * Micro Focus engine with versions 8.0.6 and above.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBatchJobRestartPointsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBatchJobRestartPoints(
    request: Operations.ListBatchJobRestartPointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBatchJobRestartPointsResponse, Operations.ListBatchJobRestartPointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/applications/{applicationId}/batch-job-executions/{executionId}/steps",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "executionId", value: request.executionId, schema: s.string() },
        ],
        query: [
          {
            name: "authSecretsManagerArn",
            value: request.authSecretsManagerArn,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBatchJobRestartPointsResponseSchema },
        errorFactory: Operations.ListBatchJobRestartPointsError,
      },
      options,
    );
  }

  /**
   * List Data Set Export History
   *
   * @remarks
   * Lists the data set exports for the specified application.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDataSetExportHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDataSetExportHistory(
    request: Operations.ListDataSetExportHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSetExportHistoryResponse, Operations.ListDataSetExportHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-export-tasks"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSetExportHistoryResponseSchema },
        errorFactory: Operations.ListDataSetExportHistoryError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateDataSetExportTaskRequest = {
    /** The unique identifier of the application for which you want to export data sets. */
    applicationId: string;
    body?: ApplicationsDatasetExportTaskRequest;
  };

  export class CreateDataSetExportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataSetExportTaskError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetDataSetExportTaskRequest = {
    /** The application identifier. */
    applicationId: string;
    /** The task identifier returned by the CreateDataSetExportTask operation. */
    taskId: string;
  };

  export class GetDataSetExportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSetExportTaskError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListBatchJobRestartPointsRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /** The unique identifier of the batch job execution. */
    executionId: string;
    /**
     * The Amazon Web Services Secrets Manager containing user's credentials for authentication and
     * authorization for List Batch Job Restart Points operation.
     */
    authSecretsManagerArn?: string;
  };

  export class ListBatchJobRestartPointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBatchJobRestartPointsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDataSetExportHistoryRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /**
     * A pagination token returned from a previous call to this operation. This specifies the next
     * item to return. To return to the beginning of the list, exclude this parameter.
     */
    nextToken?: string;
    /** The maximum number of objects to return. */
    maxResults?: number;
  };

  export class ListDataSetExportHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSetExportHistoryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
