import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationsStopRequest = {
  /**
   * Stopping an application process can take a long time. Setting this parameter to true lets you
   * force stop the application so you don't need to wait until the process finishes to apply
   * another action on the application. The default value is false.
   */
  forceStop?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsStopRequestSchema: Schema<ApplicationsStopRequest> =
  s.object<ApplicationsStopRequest>(
    {
      forceStop: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
