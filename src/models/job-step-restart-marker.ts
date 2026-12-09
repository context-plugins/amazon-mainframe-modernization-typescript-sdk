import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobStepRestartMarker = {
  /** The step name that a batch job was restarted from. */
  fromStep: string;
  /** The procedure step name that a batch job was restarted from. */
  fromProcStep?: string;
  /** The step name that a batch job was restarted to. */
  toStep?: string;
  /** The procedure step name that a batch job was restarted to. */
  toProcStep?: string;
  /**
   * Skip selected step and issue a restart from immediate successor step for an Amazon Web Services
   * Blu Age application batch job.
   */
  stepCheckpoint?: number;
  /**
   * The step-level checkpoint timestamp (creation or last modification) for an Amazon Web Services
   * Blu Age application batch job.
   */
  skip?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobStepRestartMarkerSchema: Schema<JobStepRestartMarker> = s.object<JobStepRestartMarker>(
  {
    fromStep: s.string(),
    fromProcStep: s.optional(s.string()),
    toStep: s.optional(s.string()),
    toProcStep: s.optional(s.string()),
    stepCheckpoint: s.optional(s.int()),
    skip: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
