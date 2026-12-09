import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSetSummary = {
  /** The name of the data set. */
  dataSetName: string;
  /** The type of data set. The only supported value is VSAM. */
  dataSetOrg?: string;
  /** The format of the data set. */
  format?: string;
  /** The timestamp when the data set was created. */
  creationTime?: Date;
  /** The last time the data set was updated. */
  lastUpdatedTime?: Date;
  /** The last time the data set was referenced. */
  lastReferencedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetSummarySchema: Schema<DataSetSummary> = s.object<DataSetSummary>(
  {
    dataSetName: s.string(),
    dataSetOrg: s.optional(s.string()),
    format: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    lastReferencedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
