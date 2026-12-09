import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MaintenanceSchedule = {
  /** The time the scheduled maintenance is to start. */
  startTime?: Date;
  /** The time the scheduled maintenance is to end. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceScheduleSchema: Schema<MaintenanceSchedule> = s.object<MaintenanceSchedule>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
