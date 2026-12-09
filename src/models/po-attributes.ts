import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PoAttributes = {
  /** The format of the data set records. */
  format: string;
  /** The character set encoding of the data set. */
  encoding?: string;
  /**
   * An array containing one or more filename extensions, allowing you to specify which files to be
   * included as PDS member.
   */
  memberFileExtensions: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const poAttributesSchema: Schema<PoAttributes> = s.object<PoAttributes>(
  {
    format: s.string(),
    encoding: s.optional(s.string()),
    memberFileExtensions: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
