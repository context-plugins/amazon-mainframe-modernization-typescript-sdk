import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDataSetExportTaskResponse = {
  /**
   * The task identifier. This operation is asynchronous. Use this identifier with the
   * GetDataSetExportTask operation to obtain the status of this task.
   */
  taskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataSetExportTaskResponseSchema: Schema<CreateDataSetExportTaskResponse> =
  s.object<CreateDataSetExportTaskResponse>(
    {
      taskId: s.string(),
    },
    { additionalProperties: s.json() },
  );
