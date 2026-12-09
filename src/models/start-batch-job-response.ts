import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartBatchJobResponse = {
  /** The unique identifier of this execution of the batch job. */
  executionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startBatchJobResponseSchema: Schema<StartBatchJobResponse> = s.object<StartBatchJobResponse>(
  {
    executionId: s.string(),
  },
  { additionalProperties: s.json() },
);
