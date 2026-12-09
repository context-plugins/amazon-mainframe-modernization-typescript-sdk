import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationVersionSummary = {
  /** The application version. */
  applicationVersion: number;
  /** The status of the application. */
  status: string;
  /** The reason for the reported status. */
  statusReason?: string;
  /** The timestamp when the application version was created. */
  creationTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationVersionSummarySchema: Schema<ApplicationVersionSummary> =
  s.object<ApplicationVersionSummary>(
    {
      applicationVersion: s.int(),
      status: s.string(),
      statusReason: s.optional(s.string()),
      creationTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
