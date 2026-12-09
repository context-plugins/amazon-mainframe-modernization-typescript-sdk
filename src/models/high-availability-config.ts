import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HighAvailabilityConfig = {
  /**
   * The number of instances in a high availability configuration. The minimum possible value is 1
   * and the maximum is 100.
   */
  desiredCapacity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const highAvailabilityConfigSchema: Schema<HighAvailabilityConfig> = s.object<HighAvailabilityConfig>(
  {
    desiredCapacity: s.int(),
  },
  { additionalProperties: s.json() },
);
