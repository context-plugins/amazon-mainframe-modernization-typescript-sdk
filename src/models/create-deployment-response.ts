import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDeploymentResponse = {
  /** The unique identifier of the deployment. */
  deploymentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeploymentResponseSchema: Schema<CreateDeploymentResponse> =
  s.object<CreateDeploymentResponse>(
    {
      deploymentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
