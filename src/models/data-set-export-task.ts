import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetExportSummarySchema, type DataSetExportSummary } from "./data-set-export-summary.js";

export type DataSetExportTask = {
  /** The identifier of the data set export task. */
  taskId: string;
  /** The status of the data set export task. */
  status: string;
  summary: DataSetExportSummary;
  /** If dataset exports failed, the failure reason will show here. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetExportTaskSchema: Schema<DataSetExportTask> = s.object<DataSetExportTask>(
  {
    taskId: s.string(),
    status: s.string(),
    summary: dataSetExportSummarySchema,
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
