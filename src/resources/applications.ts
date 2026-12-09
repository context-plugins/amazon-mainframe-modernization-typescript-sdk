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
  applicationsBatchJobExecutionsCancelRequestSchema,
  type ApplicationsBatchJobExecutionsCancelRequest,
} from "../models/applications-batch-job-executions-cancel-request.js";
import {
  applicationsBatchJobRequestSchema,
  type ApplicationsBatchJobRequest,
} from "../models/applications-batch-job-request.js";
import {
  applicationsDatasetImportTaskRequestSchema,
  type ApplicationsDatasetImportTaskRequest,
} from "../models/applications-dataset-import-task-request.js";
import {
  applicationsDeploymentsRequestSchema,
  type ApplicationsDeploymentsRequest,
} from "../models/applications-deployments-request.js";
import {
  applicationsRequestUpdateApplicationSchema,
  type ApplicationsRequestUpdateApplication,
} from "../models/applications-request-update-application.js";
import { applicationsRequestSchema, type ApplicationsRequest } from "../models/applications-request.js";
import {
  applicationsStopRequestSchema,
  type ApplicationsStopRequest,
} from "../models/applications-stop-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApplicationResponseSchema,
  type CreateApplicationResponse,
} from "../models/create-application-response.js";
import {
  createDataSetImportTaskResponseSchema,
  type CreateDataSetImportTaskResponse,
} from "../models/create-data-set-import-task-response.js";
import {
  createDeploymentResponseSchema,
  type CreateDeploymentResponse,
} from "../models/create-deployment-response.js";
import {
  executionTimeoutExceptionSchema,
  type ExecutionTimeoutException,
} from "../models/execution-timeout-exception.js";
import {
  getApplicationResponseSchema,
  type GetApplicationResponse,
} from "../models/get-application-response.js";
import {
  getApplicationVersionResponseSchema,
  type GetApplicationVersionResponse,
} from "../models/get-application-version-response.js";
import {
  getBatchJobExecutionResponseSchema,
  type GetBatchJobExecutionResponse,
} from "../models/get-batch-job-execution-response.js";
import {
  getDataSetDetailsResponseSchema,
  type GetDataSetDetailsResponse,
} from "../models/get-data-set-details-response.js";
import {
  getDataSetImportTaskResponseSchema,
  type GetDataSetImportTaskResponse,
} from "../models/get-data-set-import-task-response.js";
import {
  getDeploymentResponseSchema,
  type GetDeploymentResponse,
} from "../models/get-deployment-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listApplicationVersionsResponseSchema,
  type ListApplicationVersionsResponse,
} from "../models/list-application-versions-response.js";
import {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "../models/list-applications-response.js";
import {
  listBatchJobDefinitionsResponseSchema,
  type ListBatchJobDefinitionsResponse,
} from "../models/list-batch-job-definitions-response.js";
import {
  listBatchJobExecutionsResponseSchema,
  type ListBatchJobExecutionsResponse,
} from "../models/list-batch-job-executions-response.js";
import {
  listDataSetImportHistoryResponseSchema,
  type ListDataSetImportHistoryResponse,
} from "../models/list-data-set-import-history-response.js";
import { listDataSetsResponseSchema, type ListDataSetsResponse } from "../models/list-data-sets-response.js";
import {
  listDeploymentsResponseSchema,
  type ListDeploymentsResponse,
} from "../models/list-deployments-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  startBatchJobResponseSchema,
  type StartBatchJobResponse,
} from "../models/start-batch-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateApplicationResponseSchema,
  type UpdateApplicationResponse,
} from "../models/update-application-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Batch Job Execution
   *
   * @remarks
   * Cancels the running of a specific batch job execution.
   *
   * @returns Success
   *
   * @throws {@link Applications.CancelBatchJobExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  cancelBatchJobExecution(
    request: Applications.CancelBatchJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.CancelBatchJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/applications/{applicationId}/batch-job-executions/{executionId}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "executionId", value: request.executionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsBatchJobExecutionsCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.CancelBatchJobExecutionError,
      },
      options,
    );
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates a new application with given parameters. Requires an existing runtime environment and
   * application definition file.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createApplication(
    request: Applications.CreateApplicationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApplicationResponseSchema },
        errorFactory: Applications.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Create Data Set Import Task
   *
   * @remarks
   * Starts a data set import task for a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateDataSetImportTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createDataSetImportTask(
    request: Applications.CreateDataSetImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataSetImportTaskResponse, Applications.CreateDataSetImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-import-task"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsDatasetImportTaskRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataSetImportTaskResponseSchema },
        errorFactory: Applications.CreateDataSetImportTaskError,
      },
      options,
    );
  }

  /**
   * Create Deployment
   *
   * @remarks
   * Creates and starts a deployment to deploy an application into a runtime environment.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createDeployment(
    request: Applications.CreateDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDeploymentResponse, Applications.CreateDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeploymentResponseSchema },
        errorFactory: Applications.CreateDeploymentError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Deletes a specific application. You cannot delete a running application.
   *
   * @returns Success
   *
   * @throws {@link Applications.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteApplication(
    request: Applications.DeleteApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.DeleteApplicationError,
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
   * @throws {@link Applications.DeleteApplicationFromEnvironmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteApplicationFromEnvironment(
    request: Applications.DeleteApplicationFromEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationFromEnvironmentError> {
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
        errorFactory: Applications.DeleteApplicationFromEnvironmentError,
      },
      options,
    );
  }

  /**
   * Get Application
   *
   * @remarks
   * Describes the details of a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getApplication(
    request: Applications.GetApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationResponse, Applications.GetApplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationResponseSchema },
        errorFactory: Applications.GetApplicationError,
      },
      options,
    );
  }

  /**
   * Get Application Version
   *
   * @remarks
   * Returns details about a specific version of a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetApplicationVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getApplicationVersion(
    request: Applications.GetApplicationVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationVersionResponse, Applications.GetApplicationVersionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/versions/{applicationVersion}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "applicationVersion", value: request.applicationVersion, schema: s.int() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationVersionResponseSchema },
        errorFactory: Applications.GetApplicationVersionError,
      },
      options,
    );
  }

  /**
   * Get Batch Job Execution
   *
   * @remarks
   * Gets the details of a specific batch job execution for a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetBatchJobExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBatchJobExecution(
    request: Applications.GetBatchJobExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBatchJobExecutionResponse, Applications.GetBatchJobExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/applications/{applicationId}/batch-job-executions/{executionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "executionId", value: request.executionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBatchJobExecutionResponseSchema },
        errorFactory: Applications.GetBatchJobExecutionError,
      },
      options,
    );
  }

  /**
   * Get Data Set Details
   *
   * @remarks
   * Gets the details of a specific data set.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetDataSetDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDataSetDetails(
    request: Applications.GetDataSetDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSetDetailsResponse, Applications.GetDataSetDetailsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/datasets/{dataSetName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "dataSetName", value: request.dataSetName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSetDetailsResponseSchema },
        errorFactory: Applications.GetDataSetDetailsError,
      },
      options,
    );
  }

  /**
   * Get Data Set Import Task
   *
   * @remarks
   * Gets the status of a data set import task initiated with the CreateDataSetImportTask operation.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetDataSetImportTaskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDataSetImportTask(
    request: Applications.GetDataSetImportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSetImportTaskResponse, Applications.GetDataSetImportTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-import-tasks/{taskId}"),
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
        success: { kind: "json", schema: getDataSetImportTaskResponseSchema },
        errorFactory: Applications.GetDataSetImportTaskError,
      },
      options,
    );
  }

  /**
   * Get Deployment
   *
   * @remarks
   * Gets details of a specific deployment with a given deployment identifier.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDeployment(
    request: Applications.GetDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDeploymentResponse, Applications.GetDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/deployments/{deploymentId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "deploymentId", value: request.deploymentId, schema: s.string() },
          { name: "applicationId", value: request.applicationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDeploymentResponseSchema },
        errorFactory: Applications.GetDeploymentError,
      },
      options,
    );
  }

  /**
   * List Application Versions
   *
   * @remarks
   * Returns a list of the application versions for a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listApplicationVersions(
    request: Applications.ListApplicationVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListApplicationVersionsResponse, Applications.ListApplicationVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/versions"),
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
        success: { kind: "json", schema: listApplicationVersionsResponseSchema },
        errorFactory: Applications.ListApplicationVersionsError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists the applications associated with a specific Amazon Web Services account. You can provide
   * the unique identifier of a specific runtime environment in a query parameter to see all
   * applications associated with that environment.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listApplications(
    request: Applications.ListApplicationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "names", value: request.names, schema: s.optional(s.array(s.string())) },
          { name: "environmentId", value: request.environmentId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationsResponseSchema },
        errorFactory: Applications.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * List Batch Job Definitions
   *
   * @remarks
   * Lists all the available batch job definitions based on the batch job resources uploaded during
   * the application creation. You can use the batch job definitions in the list to start a batch
   * job.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListBatchJobDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBatchJobDefinitions(
    request: Applications.ListBatchJobDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBatchJobDefinitionsResponse, Applications.ListBatchJobDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/batch-job-definitions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "prefix", value: request.prefix, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBatchJobDefinitionsResponseSchema },
        errorFactory: Applications.ListBatchJobDefinitionsError,
      },
      options,
    );
  }

  /**
   * List Batch Job Executions
   *
   * @remarks
   * Lists historical, current, and scheduled batch job executions for a specific application.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListBatchJobExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBatchJobExecutions(
    request: Applications.ListBatchJobExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBatchJobExecutionsResponse, Applications.ListBatchJobExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/batch-job-executions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "executionIds", value: request.executionIds, schema: s.optional(s.array(s.string())) },
          { name: "jobName", value: request.jobName, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "startedAfter", value: request.startedAfter, schema: s.optional(s.dateTime()) },
          { name: "startedBefore", value: request.startedBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBatchJobExecutionsResponseSchema },
        errorFactory: Applications.ListBatchJobExecutionsError,
      },
      options,
    );
  }

  /**
   * List Data Set Import History
   *
   * @remarks
   * Lists the data set imports for the specified application.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListDataSetImportHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDataSetImportHistory(
    request: Applications.ListDataSetImportHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSetImportHistoryResponse, Applications.ListDataSetImportHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dataset-import-tasks"),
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
        success: { kind: "json", schema: listDataSetImportHistoryResponseSchema },
        errorFactory: Applications.ListDataSetImportHistoryError,
      },
      options,
    );
  }

  /**
   * List Data Sets
   *
   * @remarks
   * Lists the data sets imported for a specific application. In Amazon Web Services Mainframe
   * Modernization, data sets are associated with applications deployed on runtime environments.
   * This is known as importing data sets. Currently, Amazon Web Services Mainframe Modernization
   * can import data sets into catalogs using CreateDataSetImportTask.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListDataSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDataSets(
    request: Applications.ListDataSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSetsResponse, Applications.ListDataSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "prefix", value: request.prefix, schema: s.optional(s.string()) },
          { name: "nameFilter", value: request.nameFilter, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSetsResponseSchema },
        errorFactory: Applications.ListDataSetsError,
      },
      options,
    );
  }

  /**
   * List Deployments
   *
   * @remarks
   * Returns a list of all deployments of a specific application. A deployment is a combination of a
   * specific application and a specific version of that application. Each deployment is mapped to a
   * particular application version.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListDeploymentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDeployments(
    request: Applications.ListDeploymentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDeploymentsResponse, Applications.ListDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/deployments"),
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
        success: { kind: "json", schema: listDeploymentsResponseSchema },
        errorFactory: Applications.ListDeploymentsError,
      },
      options,
    );
  }

  /**
   * Start Application
   *
   * @remarks
   * Starts an application that is currently stopped.
   *
   * @returns Success
   *
   * @throws {@link Applications.StartApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startApplication(
    request: Applications.StartApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.StartApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.StartApplicationError,
      },
      options,
    );
  }

  /**
   * Start Batch Job
   *
   * @remarks
   * Starts a batch job and returns the unique identifier of this execution of the batch job. The
   * associated application must be running in order to start the batch job.
   *
   * @returns Success
   *
   * @throws {@link Applications.StartBatchJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startBatchJob(
    request: Applications.StartBatchJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartBatchJobResponse, Applications.StartBatchJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/batch-job"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsBatchJobRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startBatchJobResponseSchema },
        errorFactory: Applications.StartBatchJobError,
      },
      options,
    );
  }

  /**
   * Stop Application
   *
   * @remarks
   * Stops a running application.
   *
   * @returns Success
   *
   * @throws {@link Applications.StopApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopApplication(
    request: Applications.StopApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.StopApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.StopApplicationError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates an application and creates a new version.
   *
   * @returns Success
   *
   * @throws {@link Applications.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMainframeModernizationError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateApplication(
    request: Applications.UpdateApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApplicationResponse, Applications.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestUpdateApplicationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApplicationResponseSchema },
        errorFactory: Applications.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type CancelBatchJobExecutionRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /** The unique identifier of the batch job execution. */
    executionId: string;
    body?: ApplicationsBatchJobExecutionsCancelRequest;
  };

  export class CancelBatchJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelBatchJobExecutionError> = [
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

  export type CreateApplicationRequest = {
    body?: ApplicationsRequest;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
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

  export type CreateDataSetImportTaskRequest = {
    /** The unique identifier of the application for which you want to import data sets. */
    applicationId: string;
    body?: ApplicationsDatasetImportTaskRequest;
  };

  export class CreateDataSetImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataSetImportTaskError> = [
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

  export type CreateDeploymentRequest = {
    /** The application identifier. */
    applicationId: string;
    body?: ApplicationsDeploymentsRequest;
  };

  export class CreateDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeploymentError> = [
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

  export type DeleteApplicationRequest = {
    /** The unique identifier of the application you want to delete. */
    applicationId: string;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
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

  export type DeleteApplicationFromEnvironmentRequest = {
    /** The unique identifier of the application you want to delete. */
    applicationId: string;
    /**
     * The unique identifier of the runtime environment where the application was previously
     * deployed.
     */
    environmentId: string;
  };

  export class DeleteApplicationFromEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationFromEnvironmentError> = [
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

  export type GetApplicationRequest = {
    /** The identifier of the application. */
    applicationId: string;
  };

  export class GetApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationError> = [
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

  export type GetApplicationVersionRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /** The specific version of the application. */
    applicationVersion: number;
  };

  export class GetApplicationVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationVersionError> = [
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

  export type GetBatchJobExecutionRequest = {
    /** The identifier of the application. */
    applicationId: string;
    /** The unique identifier of the batch job execution. */
    executionId: string;
  };

  export class GetBatchJobExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBatchJobExecutionError> = [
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

  export type GetDataSetDetailsRequest = {
    /** The unique identifier of the application that this data set is associated with. */
    applicationId: string;
    /** The name of the data set. */
    dataSetName: string;
  };

  export class GetDataSetDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"executionTimeoutException", ExecutionTimeoutException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSetDetailsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 504,
        kind: "executionTimeoutException",
        decode: { kind: "json", schema: executionTimeoutExceptionSchema },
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetDataSetImportTaskRequest = {
    /** The application identifier. */
    applicationId: string;
    /** The task identifier returned by the CreateDataSetImportTask operation. */
    taskId: string;
  };

  export class GetDataSetImportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataSetImportTaskError> = [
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

  export type GetDeploymentRequest = {
    /** The unique identifier for the deployment. */
    deploymentId: string;
    /** The unique identifier of the application. */
    applicationId: string;
  };

  export class GetDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeploymentError> = [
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

  export type ListApplicationVersionsRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /**
     * A pagination token returned from a previous call to this operation. This specifies the next
     * item to return. To return to the beginning of the list, exclude this parameter.
     */
    nextToken?: string;
    /** The maximum number of application versions to return. */
    maxResults?: number;
  };

  export class ListApplicationVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationVersionsError> = [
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

  export type ListApplicationsRequest = {
    /** A pagination token to control the number of applications displayed in the list. */
    nextToken?: string;
    /** The maximum number of applications to return. */
    maxResults?: number;
    /** The names of the applications. */
    names?: string[];
    /** The unique identifier of the runtime environment where the applications are deployed. */
    environmentId?: string;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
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

  export type ListBatchJobDefinitionsRequest = {
    /** The identifier of the application. */
    applicationId: string;
    /**
     * A pagination token returned from a previous call to this operation. This specifies the next
     * item to return. To return to the beginning of the list, exclude this parameter.
     */
    nextToken?: string;
    /** The maximum number of batch job definitions to return. */
    maxResults?: number;
    /**
     * If the batch job definition is a FileBatchJobDefinition, the prefix allows you to search on
     * the file names of FileBatchJobDefinitions.
     */
    prefix?: string;
  };

  export class ListBatchJobDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBatchJobDefinitionsError> = [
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

  export type ListBatchJobExecutionsRequest = {
    /** The unique identifier of the application. */
    applicationId: string;
    /** A pagination token to control the number of batch job executions displayed in the list. */
    nextToken?: string;
    /** The maximum number of batch job executions to return. */
    maxResults?: number;
    /** The unique identifier of each batch job execution. */
    executionIds?: string[];
    /** The name of each batch job execution. */
    jobName?: string;
    /** The status of the batch job executions. */
    status?: string;
    /** The time after which the batch job executions started. */
    startedAfter?: Date;
    /** The time before the batch job executions started. */
    startedBefore?: Date;
  };

  export class ListBatchJobExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBatchJobExecutionsError> = [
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

  export type ListDataSetImportHistoryRequest = {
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

  export class ListDataSetImportHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSetImportHistoryError> = [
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

  export type ListDataSetsRequest = {
    /**
     * The unique identifier of the application for which you want to list the associated data sets.
     */
    applicationId: string;
    /**
     * A pagination token returned from a previous call to this operation. This specifies the next
     * item to return. To return to the beginning of the list, exclude this parameter.
     */
    nextToken?: string;
    /** The maximum number of objects to return. */
    maxResults?: number;
    /** The prefix of the data set name, which you can use to filter the list of data sets. */
    prefix?: string;
    /** Filter dataset name matching the specified pattern. Can use * and % as wild cards. */
    nameFilter?: string;
  };

  export class ListDataSetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"executionTimeoutException", ExecutionTimeoutException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataSetsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 504,
        kind: "executionTimeoutException",
        decode: { kind: "json", schema: executionTimeoutExceptionSchema },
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListDeploymentsRequest = {
    /** The application identifier. */
    applicationId: string;
    /**
     * A pagination token returned from a previous call to this operation. This specifies the next
     * item to return. To return to the beginning of the list, exclude this parameter.
     */
    nextToken?: string;
    /** The maximum number of objects to return. */
    maxResults?: number;
  };

  export class ListDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDeploymentsError> = [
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

  export type StartApplicationRequest = {
    /** The unique identifier of the application you want to start. */
    applicationId: string;
  };

  export class StartApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartApplicationError> = [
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

  export type StartBatchJobRequest = {
    /** The unique identifier of the application associated with this batch job. */
    applicationId: string;
    body?: ApplicationsBatchJobRequest;
  };

  export class StartBatchJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartBatchJobError> = [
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

  export type StopApplicationRequest = {
    /** The unique identifier of the application you want to stop. */
    applicationId: string;
    body?: ApplicationsStopRequest;
  };

  export class StopApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopApplicationError> = [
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

  export type UpdateApplicationRequest = {
    /** The unique identifier of the application you want to update. */
    applicationId: string;
    body?: ApplicationsRequestUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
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
}
