import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetImportTaskSchema, type DataSetImportTask } from "./data-set-import-task.js";

export type ListDataSetImportHistoryResponse = {
  /** The data set import tasks. */
  dataSetImportTasks: DataSetImportTask[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSetImportHistoryResponseSchema: Schema<ListDataSetImportHistoryResponse> =
  s.object<ListDataSetImportHistoryResponse>(
    {
      dataSetImportTasks: s.array(s.lazy(() => dataSetImportTaskSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
