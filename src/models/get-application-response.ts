import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationVersionSummarySchema,
  type ApplicationVersionSummary,
} from "./application-version-summary.js";
import { deployedVersionSummarySchema, type DeployedVersionSummary } from "./deployed-version-summary.js";
import { logGroupSummarySchema, type LogGroupSummary } from "./log-group-summary.js";

export type GetApplicationResponse = {
  /** The unique identifier of the application. */
  name: string;
  /** The description of the application. */
  description?: string;
  /** The identifier of the application. */
  applicationId: string;
  /** The Amazon Resource Name (ARN) of the application. */
  applicationArn: string;
  /** The status of the application. */
  status: string;
  latestVersion: ApplicationVersionSummary;
  deployedVersion?: DeployedVersionSummary;
  /** The type of the target platform for the application. */
  engineType: string;
  /**
   * The list of log summaries. Each log summary includes the log type as well as the log group
   * identifier. These are CloudWatch logs. Amazon Web Services Mainframe Modernization pushes the
   * application log to CloudWatch under the customer's account.
   */
  logGroups?: LogGroupSummary[];
  /** The timestamp when this application was created. */
  creationTime: Date;
  /**
   * The timestamp when you last started the application. Null until the application runs for the
   * first time.
   */
  lastStartTime?: Date;
  /** A list of tags associated with the application. */
  tags?: Record<string, string>;
  /** The identifier of the runtime environment where you want to deploy the application. */
  environmentId?: string;
  /**
   * Returns the Amazon Resource Names (ARNs) of the target groups that are attached to the network
   * load balancer.
   */
  targetGroupArns?: string[];
  /**
   * The Amazon Resource Name (ARN) for the network load balancer listener created in your Amazon
   * Web Services account. Amazon Web Services Mainframe Modernization creates this listener for you
   * the first time you deploy an application.
   */
  listenerArns?: string[];
  /**
   * The port associated with the network load balancer listener created in your Amazon Web Services
   * account.
   */
  listenerPorts?: number[];
  /** The public DNS name of the load balancer created in your Amazon Web Services account. */
  loadBalancerDnsName?: string;
  /** The reason for the reported status. */
  statusReason?: string;
  /** The identifier of a customer managed key. */
  kmsKeyId?: string;
  /** The Amazon Resource Name (ARN) of the role associated with the application. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApplicationResponseSchema: Schema<GetApplicationResponse> = s.object<GetApplicationResponse>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    applicationId: s.string(),
    applicationArn: s.string(),
    status: s.string(),
    latestVersion: applicationVersionSummarySchema,
    deployedVersion: s.optional(s.lazy(() => deployedVersionSummarySchema)),
    engineType: s.string(),
    logGroups: s.optional(s.array(s.lazy(() => logGroupSummarySchema))),
    creationTime: s.dateTime(),
    lastStartTime: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    environmentId: s.optional(s.string()),
    targetGroupArns: s.optional(s.array(s.string())),
    listenerArns: s.optional(s.array(s.string())),
    listenerPorts: s.optional(s.array(s.int())),
    loadBalancerDnsName: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
