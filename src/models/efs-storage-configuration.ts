import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EfsStorageConfiguration = {
  /** The file system identifier. */
  fileSystemId: string;
  /** The mount point for the file system. */
  mountPoint: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const efsStorageConfigurationSchema: Schema<EfsStorageConfiguration> =
  s.object<EfsStorageConfiguration>(
    {
      fileSystemId: s.string(),
      mountPoint: s.string(),
    },
    { additionalProperties: s.json() },
  );
