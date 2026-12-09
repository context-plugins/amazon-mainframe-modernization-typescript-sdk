import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationSummary = {
  /** The name of the application. */
  name: string;
  /** The description of the application. */
  description?: string;
  /** The unique identifier of the application. */
  applicationId: string;
  /** The Amazon Resource Name (ARN) of the application. */
  applicationArn: string;
  /** The version of the application. */
  applicationVersion: number;
  /** The status of the application. */
  status: string;
  /** The type of the target platform for this application. */
  engineType: string;
  /** The timestamp when the application was created. */
  creationTime: Date;
  /** The unique identifier of the runtime environment that hosts this application. */
  environmentId?: string;
  /**
   * The timestamp when you last started the application. Null until the application runs for the
   * first time.
   */
  lastStartTime?: Date;
  /** Indicates the status of the latest version of the application. */
  versionStatus?: string;
  /**
   * Indicates either an ongoing deployment or if the application has ever deployed successfully.
   */
  deploymentStatus?: string;
  /** The Amazon Resource Name (ARN) of the role associated with the application. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    applicationId: s.string(),
    applicationArn: s.string(),
    applicationVersion: s.int(),
    status: s.string(),
    engineType: s.string(),
    creationTime: s.dateTime(),
    environmentId: s.optional(s.string()),
    lastStartTime: s.optional(s.dateTime()),
    versionStatus: s.optional(s.string()),
    deploymentStatus: s.optional(s.string()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
