import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobStep = {
  /** The number of a step. */
  stepNumber?: number;
  /** The name of a step. */
  stepName?: string;
  /** The number of a procedure step. */
  procStepNumber?: number;
  /** The name of a procedure step. */
  procStepName?: string;
  /** The condition code of a step. */
  stepCondCode?: string;
  /** Specifies if a step can be restarted or not. */
  stepRestartable?: boolean;
  /**
   * A registered step-level checkpoint identifier that can be used for restarting an Amazon Web
   * Services Blu Age application batch job.
   */
  stepCheckpoint?: number;
  /** The step-level checkpoint status for an Amazon Web Services Blu Age application batch job. */
  stepCheckpointStatus?: string;
  /** The step-level checkpoint status for an Amazon Web Services Blu Age application batch job. */
  stepCheckpointTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobStepSchema: Schema<JobStep> = s.object<JobStep>(
  {
    stepNumber: s.optional(s.int()),
    stepName: s.optional(s.string()),
    procStepNumber: s.optional(s.int()),
    procStepName: s.optional(s.string()),
    stepCondCode: s.optional(s.string()),
    stepRestartable: s.optional(s.boolean()),
    stepCheckpoint: s.optional(s.int()),
    stepCheckpointStatus: s.optional(s.string()),
    stepCheckpointTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
