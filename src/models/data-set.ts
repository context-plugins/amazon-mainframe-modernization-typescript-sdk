import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetOrgAttributesSchema, type DatasetOrgAttributes } from "./dataset-org-attributes.js";
import { recordLengthSchema, type RecordLength } from "./record-length.js";

export type DataSet = {
  /**
   * The storage type of the data set: database or file system. For Micro Focus, database
   * corresponds to datastore and file system corresponds to EFS/FSX. For Blu Age, there is no
   * support of file system and database corresponds to Blusam.
   */
  storageType?: string;
  /** The logical identifier for a specific data set (in mainframe format). */
  datasetName: string;
  /** Exactly one member is set. */
  datasetOrg: DatasetOrgAttributes;
  /** The relative location of the data set in the database or file system. */
  relativePath?: string;
  recordLength: RecordLength;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetSchema: Schema<DataSet> = s.object<DataSet>(
  {
    storageType: s.optional(s.string()),
    datasetName: s.string(),
    datasetOrg: datasetOrgAttributesSchema,
    relativePath: s.optional(s.string()),
    recordLength: recordLengthSchema,
  },
  { additionalProperties: s.json() },
);
