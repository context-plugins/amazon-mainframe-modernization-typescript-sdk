import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeployedVersionSummary = {
  /** The version of the deployed application. */
  applicationVersion: number;
  /** The status of the deployment. */
  status: string;
  /** The reason for the reported status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deployedVersionSummarySchema: Schema<DeployedVersionSummary> = s.object<DeployedVersionSummary>(
  {
    applicationVersion: s.int(),
    status: s.string(),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
