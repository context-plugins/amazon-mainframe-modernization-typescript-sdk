import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { highAvailabilityConfigSchema, type HighAvailabilityConfig } from "./high-availability-config.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type EnvironmentsRequest = {
  /** The name of the runtime environment. Must be unique within the account. */
  name: string;
  /** The type of instance for the runtime environment. */
  instanceType: string;
  /** The description of the runtime environment. */
  description?: string;
  /** The engine type for the runtime environment. */
  engineType: string;
  /** The version of the engine type for the runtime environment. */
  engineVersion?: string;
  /** The list of subnets associated with the VPC for this runtime environment. */
  subnetIds?: string[];
  /** The list of security groups for the VPC associated with this runtime environment. */
  securityGroupIds?: string[];
  /** Optional. The storage configurations for this runtime environment. */
  storageConfigurations?: StorageConfiguration[];
  /** Specifies whether the runtime environment is publicly accessible. */
  publiclyAccessible?: boolean;
  highAvailabilityConfig?: HighAvailabilityConfig;
  /** The tags for the runtime environment. */
  tags?: Record<string, string>;
  /**
   * Configures the maintenance window that you want for the runtime environment. The maintenance
   * window must have the format ddd:hh24:mi-ddd:hh24:mi and must be less than 24 hours. The
   * following two examples are valid maintenance windows: sun:23:45-mon:00:15 or
   * sat:01:00-sat:03:00. If you do not provide a value, a random system-generated value will be
   * assigned.
   */
  preferredMaintenanceWindow?: string;
  /** The network type required for the runtime environment. */
  networkType?: string;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to
   * create an environment. The service generates the clientToken when the API call is triggered.
   * The token expires after one hour, so if you retry the API within this timeframe with the same
   * clientToken, you will get the same response. The service also handles deleting the clientToken
   * after it expires.
   */
  clientToken?: string;
  /** The identifier of a customer managed key. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentsRequestSchema: Schema<EnvironmentsRequest> = s.object<EnvironmentsRequest>(
  {
    name: s.string(),
    instanceType: s.string(),
    description: s.optional(s.string()),
    engineType: s.string(),
    engineVersion: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    storageConfigurations: s.optional(s.array(s.lazy(() => storageConfigurationSchema))),
    publiclyAccessible: s.optional(s.boolean()),
    highAvailabilityConfig: s.optional(s.lazy(() => highAvailabilityConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    preferredMaintenanceWindow: s.optional(s.string()),
    networkType: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
