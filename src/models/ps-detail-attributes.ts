import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PsDetailAttributes = {
  /** The format of the data set records. */
  format: string;
  /** The character set encoding of the data set. */
  encoding: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const psDetailAttributesSchema: Schema<PsDetailAttributes> = s.object<PsDetailAttributes>(
  {
    format: s.string(),
    encoding: s.string(),
  },
  { additionalProperties: s.json() },
);
