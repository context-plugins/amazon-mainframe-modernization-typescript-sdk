import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileBatchJobIdentifier = {
  /** The file name for the batch job identifier. */
  fileName: string;
  /** The relative path to the file name for the batch job identifier. */
  folderPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileBatchJobIdentifierSchema: Schema<FileBatchJobIdentifier> = s.object<FileBatchJobIdentifier>(
  {
    fileName: s.string(),
    folderPath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
