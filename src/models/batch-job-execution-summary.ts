import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchJobIdentifierSchema, type BatchJobIdentifier } from "./batch-job-identifier.js";

export type BatchJobExecutionSummary = {
  /** The unique identifier of this execution of the batch job. */
  executionId: string;
  /** The unique identifier of the application that hosts this batch job. */
  applicationId: string;
  /** The unique identifier of a particular batch job. */
  jobId?: string;
  /** The name of a particular batch job. */
  jobName?: string;
  /** The type of a particular batch job execution. */
  jobType?: string;
  /** The status of a particular batch job execution. */
  status: string;
  /** The timestamp when a particular batch job execution started. */
  startTime: Date;
  /** The timestamp when this batch job execution ended. */
  endTime?: Date;
  /**
   * The batch job return code from either the Blu Age or Micro Focus runtime engines. For more
   * information, see Batch return codes in the IBM WebSphere Application Server documentation.
   */
  returnCode?: string;
  /** Exactly one member is set. */
  batchJobIdentifier?: BatchJobIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchJobExecutionSummarySchema: Schema<BatchJobExecutionSummary> =
  s.object<BatchJobExecutionSummary>(
    {
      executionId: s.string(),
      applicationId: s.string(),
      jobId: s.optional(s.string()),
      jobName: s.optional(s.string()),
      jobType: s.optional(s.string()),
      status: s.string(),
      startTime: s.dateTime(),
      endTime: s.optional(s.dateTime()),
      returnCode: s.optional(s.string()),
      batchJobIdentifier: s.optional(s.lazy(() => batchJobIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
