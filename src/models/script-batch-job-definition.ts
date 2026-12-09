import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScriptBatchJobDefinition = {
  /** The name of the script containing the batch job definition. */
  scriptName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scriptBatchJobDefinitionSchema: Schema<ScriptBatchJobDefinition> =
  s.object<ScriptBatchJobDefinition>(
    {
      scriptName: s.string(),
    },
    { additionalProperties: s.json() },
  );
