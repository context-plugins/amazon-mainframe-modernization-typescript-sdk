import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileBatchJobIdentifierSchema, type FileBatchJobIdentifier } from "./file-batch-job-identifier.js";
import {
  restartBatchJobIdentifierSchema,
  type RestartBatchJobIdentifier,
} from "./restart-batch-job-identifier.js";
import { s3BatchJobIdentifierSchema, type S3BatchJobIdentifier } from "./s3-batch-job-identifier.js";
import {
  scriptBatchJobIdentifierSchema,
  type ScriptBatchJobIdentifier,
} from "./script-batch-job-identifier.js";

/** Exactly one member is set. */
export type BatchJobIdentifier = {
  fileBatchJobIdentifier?: FileBatchJobIdentifier;
  scriptBatchJobIdentifier?: ScriptBatchJobIdentifier;
  s3BatchJobIdentifier?: S3BatchJobIdentifier;
  restartBatchJobIdentifier?: RestartBatchJobIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchJobIdentifierSchema: Schema<BatchJobIdentifier> = s.object<BatchJobIdentifier>(
  {
    fileBatchJobIdentifier: s.optional(s.lazy(() => fileBatchJobIdentifierSchema)),
    scriptBatchJobIdentifier: s.optional(s.lazy(() => scriptBatchJobIdentifierSchema)),
    s3BatchJobIdentifier: s.optional(s.lazy(() => s3BatchJobIdentifierSchema)),
    restartBatchJobIdentifier: s.optional(s.lazy(() => restartBatchJobIdentifierSchema)),
  },
  { additionalProperties: s.json() },
);
