import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentsRequestUpdateEnvironment = {
  /**
   * The desired capacity for the runtime environment to update. The minimum possible value is 0 and
   * the maximum is 100.
   */
  desiredCapacity?: number;
  /** The instance type for the runtime environment to update. */
  instanceType?: string;
  /** The version of the runtime engine for the runtime environment. */
  engineVersion?: string;
  /**
   * Configures the maintenance window that you want for the runtime environment. The maintenance
   * window must have the format ddd:hh24:mi-ddd:hh24:mi and must be less than 24 hours. The
   * following two examples are valid maintenance windows: sun:23:45-mon:00:15 or
   * sat:01:00-sat:03:00. If you do not provide a value, a random system-generated value will be
   * assigned.
   */
  preferredMaintenanceWindow?: string;
  /**
   * Indicates whether to update the runtime environment during the maintenance window. The default
   * is false. Currently, Amazon Web Services Mainframe Modernization accepts the engineVersion
   * parameter only if applyDuringMaintenanceWindow is true. If any parameter other than
   * engineVersion is provided in UpdateEnvironmentRequest, it will fail if
   * applyDuringMaintenanceWindow is set to true.
   */
  applyDuringMaintenanceWindow?: boolean;
  /**
   * Forces the updates on the environment. This option is needed if the applications in the
   * environment are not stopped or if there are ongoing application-related activities in the
   * environment. If you use this option, be aware that it could lead to data corruption in the
   * applications, and that you might need to perform repair and recovery procedures for the
   * applications. This option is not needed if the attribute being updated is
   * preferredMaintenanceWindow.
   */
  forceUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentsRequestUpdateEnvironmentSchema: Schema<EnvironmentsRequestUpdateEnvironment> =
  s.object<EnvironmentsRequestUpdateEnvironment>(
    {
      desiredCapacity: s.optional(s.int()),
      instanceType: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      applyDuringMaintenanceWindow: s.optional(s.boolean()),
      forceUpdate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
