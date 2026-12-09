import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationsBatchJobExecutionsCancelRequest = {
  /**
   * The Amazon Web Services Secrets Manager containing user's credentials for authentication and
   * authorization for Cancel Batch Job Execution operation.
   */
  authSecretsManagerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsBatchJobExecutionsCancelRequestSchema: Schema<ApplicationsBatchJobExecutionsCancelRequest> =
  s.object<ApplicationsBatchJobExecutionsCancelRequest>(
    {
      authSecretsManagerArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
