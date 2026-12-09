import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationsDeploymentsRequest = {
  /** The identifier of the runtime environment where you want to deploy this application. */
  environmentId: string;
  /** The version of the application to deploy. */
  applicationVersion: number;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to
   * create a deployment. The service generates the clientToken when the API call is triggered. The
   * token expires after one hour, so if you retry the API within this timeframe with the same
   * clientToken, you will get the same response. The service also handles deleting the clientToken
   * after it expires.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsDeploymentsRequestSchema: Schema<ApplicationsDeploymentsRequest> =
  s.object<ApplicationsDeploymentsRequest>(
    {
      environmentId: s.string(),
      applicationVersion: s.int(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
