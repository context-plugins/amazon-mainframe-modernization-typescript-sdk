import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStepRestartMarkerSchema, type JobStepRestartMarker } from "./job-step-restart-marker.js";

export type RestartBatchJobIdentifier = {
  /** The executionId from the StartBatchJob response when the job ran for the first time. */
  executionId: string;
  jobStepRestartMarker: JobStepRestartMarker;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restartBatchJobIdentifierSchema: Schema<RestartBatchJobIdentifier> =
  s.object<RestartBatchJobIdentifier>(
    {
      executionId: s.string(),
      jobStepRestartMarker: jobStepRestartMarkerSchema,
    },
    { additionalProperties: s.json() },
  );
