import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchJobExecutionSummarySchema,
  type BatchJobExecutionSummary,
} from "./batch-job-execution-summary.js";

export type ListBatchJobExecutionsResponse = {
  /** Returns a list of batch job executions for an application. */
  batchJobExecutions: BatchJobExecutionSummary[];
  /**
   * A pagination token that's returned when the response doesn't contain all batch job executions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBatchJobExecutionsResponseSchema: Schema<ListBatchJobExecutionsResponse> =
  s.object<ListBatchJobExecutionsResponse>(
    {
      batchJobExecutions: s.array(s.lazy(() => batchJobExecutionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
