import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSummarySchema, type ApplicationSummary } from "./application-summary.js";

export type ListApplicationsResponse = {
  /** Returns a list of summary details for all the applications in a runtime environment. */
  applications: ApplicationSummary[];
  /** A pagination token that's returned when the response doesn't contain all applications. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      applications: s.array(s.lazy(() => applicationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
