import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { efsStorageConfigurationSchema, type EfsStorageConfiguration } from "./efs-storage-configuration.js";
import { fsxStorageConfigurationSchema, type FsxStorageConfiguration } from "./fsx-storage-configuration.js";

/** Exactly one member is set. */
export type StorageConfiguration = {
  efs?: EfsStorageConfiguration;
  fsx?: FsxStorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigurationSchema: Schema<StorageConfiguration> = s.object<StorageConfiguration>(
  {
    efs: s.optional(s.lazy(() => efsStorageConfigurationSchema)),
    fsx: s.optional(s.lazy(() => fsxStorageConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
