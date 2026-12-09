import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { highAvailabilityConfigSchema, type HighAvailabilityConfig } from "./high-availability-config.js";
import { pendingMaintenanceSchema, type PendingMaintenance } from "./pending-maintenance.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type GetEnvironmentResponse = {
  /** The name of the runtime environment. Must be unique within the account. */
  name: string;
  /** The description of the runtime environment. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the runtime environment. */
  environmentArn: string;
  /** The unique identifier of the runtime environment. */
  environmentId: string;
  /** The type of instance underlying the runtime environment. */
  instanceType: string;
  /**
   * The status of the runtime environment. If the Amazon Web Services Mainframe Modernization
   * environment is missing a connection to the customer owned dependent resource, the status will
   * be Unhealthy.
   */
  status: string;
  /** The target platform for the runtime environment. */
  engineType: string;
  /** The version of the runtime engine. */
  engineVersion: string;
  /** The unique identifier for the VPC used with this runtime environment. */
  vpcId: string;
  /** The unique identifiers of the subnets assigned to this runtime environment. */
  subnetIds: string[];
  /** The unique identifiers of the security groups assigned to this runtime environment. */
  securityGroupIds: string[];
  /** The timestamp when the runtime environment was created. */
  creationTime: Date;
  /** The storage configurations defined for the runtime environment. */
  storageConfigurations?: StorageConfiguration[];
  /** The tags defined for this runtime environment. */
  tags?: Record<string, string>;
  highAvailabilityConfig?: HighAvailabilityConfig;
  /** Whether applications running in this runtime environment are publicly accessible. */
  publiclyAccessible?: boolean;
  /**
   * The number of instances included in the runtime environment. A standalone runtime environment
   * has a maximum of one instance. Currently, a high availability runtime environment has a maximum
   * of two instances.
   */
  actualCapacity?: number;
  /** The Amazon Resource Name (ARN) for the load balancer used with the runtime environment. */
  loadBalancerArn?: string;
  /** The reason for the reported status. */
  statusReason?: string;
  /**
   * The maintenance window for the runtime environment. If you don't provide a value for the
   * maintenance window, the service assigns a random value.
   */
  preferredMaintenanceWindow?: string;
  pendingMaintenance?: PendingMaintenance;
  /** The identifier of a customer managed key. */
  kmsKeyId?: string;
  /** The network type supported by the runtime environment. */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentResponseSchema: Schema<GetEnvironmentResponse> = s.object<GetEnvironmentResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    environmentArn: s.string(),
    environmentId: s.string(),
    instanceType: s.string(),
    status: s.string(),
    engineType: s.string(),
    engineVersion: s.string(),
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    securityGroupIds: s.array(s.string()),
    creationTime: s.dateTime(),
    storageConfigurations: s.optional(s.array(s.lazy(() => storageConfigurationSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    highAvailabilityConfig: s.optional(s.lazy(() => highAvailabilityConfigSchema)),
    publiclyAccessible: s.optional(s.boolean()),
    actualCapacity: s.optional(s.int()),
    loadBalancerArn: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    pendingMaintenance: s.optional(s.lazy(() => pendingMaintenanceSchema)),
    kmsKeyId: s.optional(s.string()),
    networkType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
