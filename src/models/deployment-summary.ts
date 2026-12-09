import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeploymentSummary = {
  /** The unique identifier of the deployment. */
  deploymentId: string;
  /** The unique identifier of the application. */
  applicationId: string;
  /** The unique identifier of the runtime environment. */
  environmentId: string;
  /** The version of the application. */
  applicationVersion: number;
  /** The current status of the deployment. */
  status: string;
  /** The timestamp when the deployment was created. */
  creationTime: Date;
  /** The reason for the reported status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentSummarySchema: Schema<DeploymentSummary> = s.object<DeploymentSummary>(
  {
    deploymentId: s.string(),
    applicationId: s.string(),
    environmentId: s.string(),
    applicationVersion: s.int(),
    status: s.string(),
    creationTime: s.dateTime(),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
