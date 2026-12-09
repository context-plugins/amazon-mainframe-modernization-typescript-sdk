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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createEnvironmentResponseSchema,
  type CreateEnvironmentResponse,
} from "../models/create-environment-response.js";
import {
  environmentsRequestUpdateEnvironmentSchema,
  type EnvironmentsRequestUpdateEnvironment,
} from "../models/environments-request-update-environment.js";
import { environmentsRequestSchema, type EnvironmentsRequest } from "../models/environments-request.js";
import {
  getEnvironmentResponseSchema,
  type GetEnvironmentResponse,
} from "../models/get-environment-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentsResponseSchema,
  type ListEnvironmentsResponse,
} from "../models/list-environments-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateEnvironmentResponseSchema,
  type UpdateEnvironmentResponse,
} from "../models/update-environment-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Environments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment
   *
   * @remarks
   * Creates a runtime environment for a given runtime engine.
   *
   * @returns Success
   *
   * @throws {@link Environments.CreateEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createEnvironment(
    request: Environments.CreateEnvironmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEnvironmentResponse, Environments.CreateEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/environments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => environmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnvironmentResponseSchema },
        errorFactory: Environments.CreateEnvironmentError,
      },
      options,
    );
  }

  /**
   * Delete Application From Environment
   *
   * @remarks
   * Deletes a specific application from the specific runtime environment where it was previously
   * deployed. You cannot delete a runtime environment using DeleteEnvironment if any application
   * has ever been deployed to it. This API removes the association of the application with the
   * runtime environment so you can delete the environment smoothly.
   *
   * @returns Success
   *
   * @throws {@link Environments.DeleteApplicationFromEnvironment2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteApplicationFromEnvironment2(
    request: Environments.DeleteApplicationFromEnvironment2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Environments.DeleteApplicationFromEnvironment2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/applications/{applicationId}/environment/{environmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "environmentId", value: request.environmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Environments.DeleteApplicationFromEnvironment2Error,
      },
      options,
    );
  }

  /**
   * Delete Environment
   *
   * @remarks
   * Deletes a specific runtime environment. The environment cannot contain deployed applications.
   * If it does, you must delete those applications before you delete the environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.DeleteEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteEnvironment(
    request: Environments.DeleteEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Environments.DeleteEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/environments/{environmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "environmentId", value: request.environmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Environments.DeleteEnvironmentError,
      },
      options,
    );
  }

  /**
   * Get Environment
   *
   * @remarks
   * Describes a specific runtime environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.GetEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getEnvironment(
    request: Environments.GetEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentResponse, Environments.GetEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/environments/{environmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "environmentId", value: request.environmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEnvironmentResponseSchema },
        errorFactory: Environments.GetEnvironmentError,
      },
      options,
    );
  }

  /**
   * List Environments
   *
   * @remarks
   * Lists the runtime environments.
   *
   * @returns Success
   *
   * @throws {@link Environments.ListEnvironmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listEnvironments(
    request: Environments.ListEnvironmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEnvironmentsResponse, Environments.ListEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/environments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "names", value: request.names, schema: s.optional(s.array(s.string())) },
          { name: "engineType", value: request.engineType, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentsResponseSchema },
        errorFactory: Environments.ListEnvironmentsError,
      },
      options,
    );
  }

  /**
   * Update Environment
   *
   * @remarks
   * Updates the configuration details for a specific runtime environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.UpdateEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateEnvironment(
    request: Environments.UpdateEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEnvironmentResponse, Environments.UpdateEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/environments/{environmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "environmentId", value: request.environmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => environmentsRequestUpdateEnvironmentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnvironmentResponseSchema },
        errorFactory: Environments.UpdateEnvironmentError,
      },
      options,
    );
  }
}

export namespace Environments {
  export type CreateEnvironmentRequest = {
    body?: EnvironmentsRequest;
  };

  export class CreateEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnvironmentError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteApplicationFromEnvironment2Request = {
    /** The unique identifier of the application you want to delete. */
    applicationId: string;
    /**
     * The unique identifier of the runtime environment where the application was previously
     * deployed.
     */
    environmentId: string;
  };

  export class DeleteApplicationFromEnvironment2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationFromEnvironment2Error> = [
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

  export type DeleteEnvironmentRequest = {
    /** The unique identifier of the runtime environment you want to delete. */
    environmentId: string;
  };

  export class DeleteEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetEnvironmentRequest = {
    /** The unique identifier of the runtime environment. */
    environmentId: string;
  };

  export class GetEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentError> = [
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

  export type ListEnvironmentsRequest = {
    /** A pagination token to control the number of runtime environments displayed in the list. */
    nextToken?: string;
    /** The maximum number of runtime environments to return. */
    maxResults?: number;
    /** The names of the runtime environments. Must be unique within the account. */
    names?: string[];
    /** The engine type for the runtime environment. */
    engineType?: string;
  };

  export class ListEnvironmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateEnvironmentRequest = {
    /** The unique identifier of the runtime environment that you want to update. */
    environmentId: string;
    body?: EnvironmentsRequestUpdateEnvironment;
  };

  export class UpdateEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnvironmentError> = [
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
}
