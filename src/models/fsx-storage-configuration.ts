import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FsxStorageConfiguration = {
  /** The file system identifier. */
  fileSystemId: string;
  /** The mount point for the file system. */
  mountPoint: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fsxStorageConfigurationSchema: Schema<FsxStorageConfiguration> =
  s.object<FsxStorageConfiguration>(
    {
      fileSystemId: s.string(),
      mountPoint: s.string(),
    },
    { additionalProperties: s.json() },
  );
