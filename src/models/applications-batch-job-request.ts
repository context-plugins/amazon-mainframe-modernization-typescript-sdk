import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchJobIdentifierSchema, type BatchJobIdentifier } from "./batch-job-identifier.js";

export type ApplicationsBatchJobRequest = {
  /** Exactly one member is set. */
  batchJobIdentifier: BatchJobIdentifier;
  /**
   * The collection of batch job parameters. For details about limits for keys and values, see
   * Coding variables in JCL.
   */
  jobParams?: Record<string, string>;
  /**
   * The Amazon Web Services Secrets Manager containing user's credentials for authentication and
   * authorization for Start Batch Job execution operation.
   */
  authSecretsManagerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsBatchJobRequestSchema: Schema<ApplicationsBatchJobRequest> =
  s.object<ApplicationsBatchJobRequest>(
    {
      batchJobIdentifier: batchJobIdentifierSchema,
      jobParams: s.optional(s.record(s.string(), s.string())),
      authSecretsManagerArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
