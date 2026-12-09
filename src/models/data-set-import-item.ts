import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetSchema, type DataSet } from "./data-set.js";
import { externalLocationSchema, type ExternalLocation } from "./external-location.js";

export type DataSetImportItem = {
  dataSet: DataSet;
  /** Exactly one member is set. */
  externalLocation: ExternalLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetImportItemSchema: Schema<DataSetImportItem> = s.object<DataSetImportItem>(
  {
    dataSet: dataSetSchema,
    externalLocation: externalLocationSchema,
  },
  { additionalProperties: s.json() },
);
