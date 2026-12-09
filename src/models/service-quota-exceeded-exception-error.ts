import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededExceptionError = {
  message: string;
  /** The ID of the resource that is exceeding the quota limit. */
  resourceId?: string;
  /**
   * The type of resource that is exceeding the quota limit for Amazon Web Services Mainframe
   * Modernization.
   */
  resourceType?: string;
  /** A code that identifies the service that the exceeded quota belongs to. */
  serviceCode?: string;
  /** The identifier of the exceeded quota. */
  quotaCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
