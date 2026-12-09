import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetExportConfigSchema, type DataSetExportConfig } from "./data-set-export-config.js";

export type ApplicationsDatasetExportTaskRequest = {
  /** Exactly one member is set. */
  exportConfig: DataSetExportConfig;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to
   * create a data set export. The service generates the clientToken when the API call is triggered.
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

export const applicationsDatasetExportTaskRequestSchema: Schema<ApplicationsDatasetExportTaskRequest> =
  s.object<ApplicationsDatasetExportTaskRequest>(
    {
      exportConfig: dataSetExportConfigSchema,
      clientToken: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
