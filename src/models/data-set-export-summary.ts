import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSetExportSummary = {
  /** The total number of data set exports. */
  total: number;
  /** The number of data set exports that have succeeded. */
  succeeded: number;
  /** The number of data set exports that have failed. */
  failed: number;
  /** The number of data set exports that are pending. */
  pending: number;
  /** The number of data set exports that are in progress. */
  inProgress: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetExportSummarySchema: Schema<DataSetExportSummary> = s.object<DataSetExportSummary>(
  {
    total: s.int(),
    succeeded: s.int(),
    failed: s.int(),
    pending: s.int(),
    inProgress: s.int(),
  },
  { additionalProperties: s.json() },
);
