import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentSummarySchema, type DeploymentSummary } from "./deployment-summary.js";

export type ListDeploymentsResponse = {
  /** The list of deployments that is returned. */
  deployments: DeploymentSummary[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeploymentsResponseSchema: Schema<ListDeploymentsResponse> =
  s.object<ListDeploymentsResponse>(
    {
      deployments: s.array(s.lazy(() => deploymentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
