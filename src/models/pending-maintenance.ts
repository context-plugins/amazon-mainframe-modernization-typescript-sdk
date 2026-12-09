import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceScheduleSchema, type MaintenanceSchedule } from "./maintenance-schedule.js";

export type PendingMaintenance = {
  schedule?: MaintenanceSchedule;
  /** The specific runtime engine that the maintenance schedule applies to. */
  engineVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingMaintenanceSchema: Schema<PendingMaintenance> = s.object<PendingMaintenance>(
  {
    schedule: s.optional(s.lazy(() => maintenanceScheduleSchema)),
    engineVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
