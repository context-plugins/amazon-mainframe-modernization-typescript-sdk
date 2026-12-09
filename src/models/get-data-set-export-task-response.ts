import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetExportSummarySchema, type DataSetExportSummary } from "./data-set-export-summary.js";

export type GetDataSetExportTaskResponse = {
  /** The task identifier. */
  taskId: string;
  /** The status of the task. */
  status: string;
  summary?: DataSetExportSummary;
  /** If dataset export failed, the failure reason will show here. */
  statusReason?: string;
  /** The identifier of a customer managed key used for exported data set encryption. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSetExportTaskResponseSchema: Schema<GetDataSetExportTaskResponse> =
  s.object<GetDataSetExportTaskResponse>(
    {
      taskId: s.string(),
      status: s.string(),
      summary: s.optional(s.lazy(() => dataSetExportSummarySchema)),
      statusReason: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
