import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alternateKeySchema, type AlternateKey } from "./alternate-key.js";
import { primaryKeySchema, type PrimaryKey } from "./primary-key.js";

export type VsamAttributes = {
  /** The record format of the data set. */
  format: string;
  /** The character set used by the data set. Can be ASCII, EBCDIC, or unknown. */
  encoding?: string;
  /**
   * Indicates whether indexes for this dataset are stored as compressed values. If you have a large
   * data set (typically &gt; 100 Mb), consider setting this flag to True.
   */
  compressed?: boolean;
  primaryKey?: PrimaryKey;
  /**
   * The alternate key definitions, if any. A legacy dataset might not have any alternate key
   * defined, but if those alternate keys definitions exist, provide them as some applications will
   * make use of them.
   */
  alternateKeys?: AlternateKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vsamAttributesSchema: Schema<VsamAttributes> = s.object<VsamAttributes>(
  {
    format: s.string(),
    encoding: s.optional(s.string()),
    compressed: s.optional(s.boolean()),
    primaryKey: s.optional(s.lazy(() => primaryKeySchema)),
    alternateKeys: s.optional(s.array(s.lazy(() => alternateKeySchema))),
  },
  { additionalProperties: s.json() },
);
