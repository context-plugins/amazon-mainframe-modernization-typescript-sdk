import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  message: string;
  /** The ID of the conflicting resource. */
  resourceId?: string;
  /** The type of the conflicting resource. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.string(),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
