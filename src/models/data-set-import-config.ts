import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetImportItemSchema, type DataSetImportItem } from "./data-set-import-item.js";

/** Exactly one member is set. */
export type DataSetImportConfig = {
  /** The Amazon S3 location of the data sets. */
  s3Location?: string;
  /** The data sets. */
  dataSets?: DataSetImportItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetImportConfigSchema: Schema<DataSetImportConfig> = s.object<DataSetImportConfig>(
  {
    s3Location: s.optional(s.string()),
    dataSets: s.optional(s.array(s.lazy(() => dataSetImportItemSchema))),
  },
  { additionalProperties: s.json() },
);
