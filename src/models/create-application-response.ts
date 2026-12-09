import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApplicationResponse = {
  /** The Amazon Resource Name (ARN) of the application. */
  applicationArn: string;
  /** The unique application identifier. */
  applicationId: string;
  /** The version number of the application. */
  applicationVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      applicationArn: s.string(),
      applicationId: s.string(),
      applicationVersion: s.int(),
    },
    { additionalProperties: s.json() },
  );
