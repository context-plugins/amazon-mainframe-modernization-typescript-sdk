import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchJobIdentifierSchema, type BatchJobIdentifier } from "./batch-job-identifier.js";
import { jobStepRestartMarkerSchema, type JobStepRestartMarker } from "./job-step-restart-marker.js";

export type GetBatchJobExecutionResponse = {
  /** The unique identifier for this batch job execution. */
  executionId: string;
  /** The identifier of the application. */
  applicationId: string;
  /** The unique identifier for this batch job. */
  jobId?: string;
  /** The name of this batch job. */
  jobName?: string;
  /** The user for the job. */
  jobUser?: string;
  /** The type of job. */
  jobType?: string;
  /** The status of the batch job execution. */
  status: string;
  /** The timestamp when the batch job execution started. */
  startTime: Date;
  /** The timestamp when the batch job execution ended. */
  endTime?: Date;
  /** The reason for the reported status. */
  statusReason?: string;
  /**
   * The batch job return code from either the Blu Age or Micro Focus runtime engines. For more
   * information, see Batch return codes in the IBM WebSphere Application Server documentation.
   */
  returnCode?: string;
  /** Exactly one member is set. */
  batchJobIdentifier?: BatchJobIdentifier;
  jobStepRestartMarker?: JobStepRestartMarker;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBatchJobExecutionResponseSchema: Schema<GetBatchJobExecutionResponse> =
  s.object<GetBatchJobExecutionResponse>(
    {
      executionId: s.string(),
      applicationId: s.string(),
      jobId: s.optional(s.string()),
      jobName: s.optional(s.string()),
      jobUser: s.optional(s.string()),
      jobType: s.optional(s.string()),
      status: s.string(),
      startTime: s.dateTime(),
      endTime: s.optional(s.dateTime()),
      statusReason: s.optional(s.string()),
      returnCode: s.optional(s.string()),
      batchJobIdentifier: s.optional(s.lazy(() => batchJobIdentifierSchema)),
      jobStepRestartMarker: s.optional(s.lazy(() => jobStepRestartMarkerSchema)),
    },
    { additionalProperties: s.json() },
  );
