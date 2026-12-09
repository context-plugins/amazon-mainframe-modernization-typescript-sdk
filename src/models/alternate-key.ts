import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlternateKey = {
  /** The name of the alternate key. */
  name?: string;
  /**
   * A positive integer value representing the offset to mark the start of the alternate key part in
   * the record byte array.
   */
  offset: number;
  /** A strictly positive integer value representing the length of the alternate key. */
  length: number;
  /**
   * Indicates whether the alternate key values are supposed to be unique for the given data set.
   */
  allowDuplicates?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alternateKeySchema: Schema<AlternateKey> = s.object<AlternateKey>(
  {
    name: s.optional(s.string()),
    offset: s.int(),
    length: s.int(),
    allowDuplicates: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
