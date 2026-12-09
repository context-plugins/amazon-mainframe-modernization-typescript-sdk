import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEnvironmentResponse = {
  /** The unique identifier of the runtime environment. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentResponseSchema: Schema<CreateEnvironmentResponse> =
  s.object<CreateEnvironmentResponse>(
    {
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
