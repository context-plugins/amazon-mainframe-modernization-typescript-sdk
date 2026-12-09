import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EngineVersionsSummary = {
  /** The type of target platform for the application. */
  engineType: string;
  /** The version of the engine type used by the application. */
  engineVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineVersionsSummarySchema: Schema<EngineVersionsSummary> = s.object<EngineVersionsSummary>(
  {
    engineType: s.string(),
    engineVersion: s.string(),
  },
  { additionalProperties: s.json() },
);
