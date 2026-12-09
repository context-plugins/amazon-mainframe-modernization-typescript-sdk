import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobIdentifierSchema, type JobIdentifier } from "./job-identifier.js";

export type S3BatchJobIdentifier = {
  /** The Amazon S3 bucket that contains the batch job definitions. */
  bucket: string;
  /**
   * The key prefix that specifies the path to the folder in the S3 bucket that has the batch job
   * definitions.
   */
  keyPrefix?: string;
  /** Exactly one member is set. */
  identifier: JobIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3BatchJobIdentifierSchema: Schema<S3BatchJobIdentifier> = s.object<S3BatchJobIdentifier>(
  {
    bucket: s.string(),
    keyPrefix: s.optional(s.string()),
    identifier: jobIdentifierSchema,
  },
  { additionalProperties: s.json() },
);
