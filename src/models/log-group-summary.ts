import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogGroupSummary = {
  /** The type of log. */
  logType: string;
  /** The name of the log group. */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupSummarySchema: Schema<LogGroupSummary> = s.object<LogGroupSummary>(
  {
    logType: s.string(),
    logGroupName: s.string(),
  },
  { additionalProperties: s.json() },
);
