import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationVersionSummarySchema,
  type ApplicationVersionSummary,
} from "./application-version-summary.js";

export type ListApplicationVersionsResponse = {
  /** The list of application versions. */
  applicationVersions: ApplicationVersionSummary[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationVersionsResponseSchema: Schema<ListApplicationVersionsResponse> =
  s.object<ListApplicationVersionsResponse>(
    {
      applicationVersions: s.array(s.lazy(() => applicationVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
