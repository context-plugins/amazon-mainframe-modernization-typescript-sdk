import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetExportTaskSchema, type DataSetExportTask } from "./data-set-export-task.js";

export type ListDataSetExportHistoryResponse = {
  /** The data set export tasks. */
  dataSetExportTasks: DataSetExportTask[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSetExportHistoryResponseSchema: Schema<ListDataSetExportHistoryResponse> =
  s.object<ListDataSetExportHistoryResponse>(
    {
      dataSetExportTasks: s.array(s.lazy(() => dataSetExportTaskSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
