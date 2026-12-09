import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetImportSummarySchema, type DataSetImportSummary } from "./data-set-import-summary.js";

export type GetDataSetImportTaskResponse = {
  /** The task identifier. */
  taskId: string;
  /** The status of the task. */
  status: string;
  summary?: DataSetImportSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSetImportTaskResponseSchema: Schema<GetDataSetImportTaskResponse> =
  s.object<GetDataSetImportTaskResponse>(
    {
      taskId: s.string(),
      status: s.string(),
      summary: s.optional(s.lazy(() => dataSetImportSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
