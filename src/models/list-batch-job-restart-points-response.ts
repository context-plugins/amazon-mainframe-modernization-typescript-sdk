import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStepSchema, type JobStep } from "./job-step.js";

export type ListBatchJobRestartPointsResponse = {
  /**
   * Returns all the batch job steps and related information for a batch job that previously ran.
   */
  batchJobSteps?: JobStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBatchJobRestartPointsResponseSchema: Schema<ListBatchJobRestartPointsResponse> =
  s.object<ListBatchJobRestartPointsResponse>(
    {
      batchJobSteps: s.optional(s.array(s.lazy(() => jobStepSchema))),
    },
    { additionalProperties: s.json() },
  );
