import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApplicationResponse = {
  /** The new version of the application. */
  applicationVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationResponseSchema: Schema<UpdateApplicationResponse> =
  s.object<UpdateApplicationResponse>(
    {
      applicationVersion: s.int(),
    },
    { additionalProperties: s.json() },
  );
