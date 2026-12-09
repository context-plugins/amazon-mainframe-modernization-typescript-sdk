import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationExceptionError = {
  message: string;
  /** The reason why it failed service validation. */
  reason?: string;
  /** The list of fields that failed service validation. */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.string()),
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
