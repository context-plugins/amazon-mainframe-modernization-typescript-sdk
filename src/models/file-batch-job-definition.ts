import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileBatchJobDefinition = {
  /** The name of the file containing the batch job definition. */
  fileName: string;
  /** The path to the file containing the batch job definition. */
  folderPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileBatchJobDefinitionSchema: Schema<FileBatchJobDefinition> = s.object<FileBatchJobDefinition>(
  {
    fileName: s.string(),
    folderPath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
