import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordLength = {
  /** The minimum record length of a record. */
  min: number;
  /** The maximum record length. In case of fixed, both minimum and maximum are the same. */
  max: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordLengthSchema: Schema<RecordLength> = s.object<RecordLength>(
  {
    min: s.int(),
    max: s.int(),
  },
  { additionalProperties: s.json() },
);
