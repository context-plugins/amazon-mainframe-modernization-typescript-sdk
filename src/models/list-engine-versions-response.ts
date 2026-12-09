import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineVersionsSummarySchema, type EngineVersionsSummary } from "./engine-versions-summary.js";

export type ListEngineVersionsResponse = {
  /** Returns the engine versions. */
  engineVersions: EngineVersionsSummary[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEngineVersionsResponseSchema: Schema<ListEngineVersionsResponse> =
  s.object<ListEngineVersionsResponse>(
    {
      engineVersions: s.array(s.lazy(() => engineVersionsSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
