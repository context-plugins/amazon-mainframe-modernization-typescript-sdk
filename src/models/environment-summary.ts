import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentSummary = {
  /** The name of the runtime environment. */
  name: string;
  /** The Amazon Resource Name (ARN) of a particular runtime environment. */
  environmentArn: string;
  /** The unique identifier of a particular runtime environment. */
  environmentId: string;
  /** The instance type of the runtime environment. */
  instanceType: string;
  /** The status of the runtime environment */
  status: string;
  /** The target platform for the runtime environment. */
  engineType: string;
  /** The version of the runtime engine. */
  engineVersion: string;
  /** The timestamp when the runtime environment was created. */
  creationTime: Date;
  /** The network type supported by the runtime environment. */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentSummarySchema: Schema<EnvironmentSummary> = s.object<EnvironmentSummary>(
  {
    name: s.string(),
    environmentArn: s.string(),
    environmentId: s.string(),
    instanceType: s.string(),
    status: s.string(),
    engineType: s.string(),
    engineVersion: s.string(),
    creationTime: s.dateTime(),
    networkType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
