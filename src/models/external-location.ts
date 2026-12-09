import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ExternalLocation = {
  /** The URI of the Amazon S3 bucket. */
  s3Location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalLocationSchema: Schema<ExternalLocation> = s.object<ExternalLocation>(
  {
    s3Location: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
