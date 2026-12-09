import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentSummarySchema, type EnvironmentSummary } from "./environment-summary.js";

export type ListEnvironmentsResponse = {
  /** Returns a list of summary details for all the runtime environments in your account. */
  environments: EnvironmentSummary[];
  /**
   * A pagination token that's returned when the response doesn't contain all the runtime
   * environments.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnvironmentsResponseSchema: Schema<ListEnvironmentsResponse> =
  s.object<ListEnvironmentsResponse>(
    {
      environments: s.array(s.lazy(() => environmentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
