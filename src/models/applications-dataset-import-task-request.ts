import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetImportConfigSchema, type DataSetImportConfig } from "./data-set-import-config.js";

export type ApplicationsDatasetImportTaskRequest = {
  /** Exactly one member is set. */
  importConfig: DataSetImportConfig;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request to
   * create a data set import. The service generates the clientToken when the API call is triggered.
   * The token expires after one hour, so if you retry the API within this timeframe with the same
   * clientToken, you will get the same response. The service also handles deleting the clientToken
   * after it expires.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsDatasetImportTaskRequestSchema: Schema<ApplicationsDatasetImportTaskRequest> =
  s.object<ApplicationsDatasetImportTaskRequest>(
    {
      importConfig: dataSetImportConfigSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
