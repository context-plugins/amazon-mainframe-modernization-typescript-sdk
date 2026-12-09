import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type JobIdentifier = {
  /** The name of the file that contains the batch job definition. */
  fileName?: string;
  /** The name of the script that contains the batch job definition. */
  scriptName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobIdentifierSchema: Schema<JobIdentifier> = s.object<JobIdentifier>(
  {
    fileName: s.optional(s.string()),
    scriptName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
