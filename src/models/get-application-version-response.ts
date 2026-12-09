import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApplicationVersionResponse = {
  /** The name of the application version. */
  name: string;
  /** The specific version of the application. */
  applicationVersion: number;
  /** The application description. */
  description?: string;
  /**
   * The content of the application definition. This is a JSON object that contains the resource
   * configuration and definitions that identify an application.
   */
  definitionContent: string;
  /** The status of the application version. */
  status: string;
  /** The timestamp when the application version was created. */
  creationTime: Date;
  /** The reason for the reported status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationVersionResponseSchema: Schema<GetApplicationVersionResponse> =
  s.object<GetApplicationVersionResponse>(
    {
      name: s.string(),
      applicationVersion: s.int(),
      description: s.optional(s.string()),
      definitionContent: s.string(),
      status: s.string(),
      creationTime: s.dateTime(),
      statusReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
