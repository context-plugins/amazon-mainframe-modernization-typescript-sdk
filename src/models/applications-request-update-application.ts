import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { definitionSchema, type Definition } from "./definition.js";

export type ApplicationsRequestUpdateApplication = {
  /** The description of the application to update. */
  description?: string;
  /** The current version of the application to update. */
  currentApplicationVersion: number;
  /** Exactly one member is set. */
  definition?: Definition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestUpdateApplicationSchema: Schema<ApplicationsRequestUpdateApplication> =
  s.object<ApplicationsRequestUpdateApplication>(
    {
      description: s.optional(s.string()),
      currentApplicationVersion: s.int(),
      definition: s.optional(s.lazy(() => definitionSchema)),
    },
    { additionalProperties: s.json() },
  );
