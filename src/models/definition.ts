import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Definition = {
  /** The S3 bucket that contains the application definition. */
  s3Location?: string;
  /**
   * The content of the application definition. This is a JSON object that contains the resource
   * configuration/definitions that identify an application.
   */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const definitionSchema: Schema<Definition> = s.object<Definition>(
  {
    s3Location: s.optional(s.string()),
    content: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
