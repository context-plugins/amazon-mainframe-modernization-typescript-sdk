import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrimaryKey = {
  /** A name for the Primary Key. */
  name?: string;
  /**
   * A positive integer value representing the offset to mark the start of the primary key in the
   * record byte array.
   */
  offset: number;
  /** A strictly positive integer value representing the length of the primary key. */
  length: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryKeySchema: Schema<PrimaryKey> = s.object<PrimaryKey>(
  {
    name: s.optional(s.string()),
    offset: s.int(),
    length: s.int(),
  },
  { additionalProperties: s.json() },
);
