import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileBatchJobDefinitionSchema, type FileBatchJobDefinition } from "./file-batch-job-definition.js";
import {
  scriptBatchJobDefinitionSchema,
  type ScriptBatchJobDefinition,
} from "./script-batch-job-definition.js";

/** Exactly one member is set. */
export type BatchJobDefinition = {
  fileBatchJobDefinition?: FileBatchJobDefinition;
  scriptBatchJobDefinition?: ScriptBatchJobDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchJobDefinitionSchema: Schema<BatchJobDefinition> = s.object<BatchJobDefinition>(
  {
    fileBatchJobDefinition: s.optional(s.lazy(() => fileBatchJobDefinitionSchema)),
    scriptBatchJobDefinition: s.optional(s.lazy(() => scriptBatchJobDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
