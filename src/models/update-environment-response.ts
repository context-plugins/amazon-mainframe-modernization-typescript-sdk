import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEnvironmentResponse = {
  /** The unique identifier of the runtime environment that was updated. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentResponseSchema: Schema<UpdateEnvironmentResponse> =
  s.object<UpdateEnvironmentResponse>(
    {
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
