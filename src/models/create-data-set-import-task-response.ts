import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDataSetImportTaskResponse = {
  /**
   * The task identifier. This operation is asynchronous. Use this identifier with the
   * GetDataSetImportTask operation to obtain the status of this task.
   */
  taskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataSetImportTaskResponseSchema: Schema<CreateDataSetImportTaskResponse> =
  s.object<CreateDataSetImportTaskResponse>(
    {
      taskId: s.string(),
    },
    { additionalProperties: s.json() },
  );
