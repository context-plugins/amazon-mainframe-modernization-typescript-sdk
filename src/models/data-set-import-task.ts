import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetImportSummarySchema, type DataSetImportSummary } from "./data-set-import-summary.js";

export type DataSetImportTask = {
  /** The identifier of the data set import task. */
  taskId: string;
  /** The status of the data set import task. */
  status: string;
  summary: DataSetImportSummary;
  /** If dataset import failed, the failure reason will show here. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetImportTaskSchema: Schema<DataSetImportTask> = s.object<DataSetImportTask>(
  {
    taskId: s.string(),
    status: s.string(),
    summary: dataSetImportSummarySchema,
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
