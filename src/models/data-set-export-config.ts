import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetExportItemSchema, type DataSetExportItem } from "./data-set-export-item.js";

/** Exactly one member is set. */
export type DataSetExportConfig = {
  /** The Amazon S3 location of the data sets. */
  s3Location?: string;
  /** The data sets. */
  dataSets?: DataSetExportItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetExportConfigSchema: Schema<DataSetExportConfig> = s.object<DataSetExportConfig>(
  {
    s3Location: s.optional(s.string()),
    dataSets: s.optional(s.array(s.lazy(() => dataSetExportItemSchema))),
  },
  { additionalProperties: s.json() },
);
