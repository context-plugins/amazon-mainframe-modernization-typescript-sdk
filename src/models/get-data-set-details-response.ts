import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  datasetDetailOrgAttributesSchema,
  type DatasetDetailOrgAttributes,
} from "./dataset-detail-org-attributes.js";

export type GetDataSetDetailsResponse = {
  /** The name of the data set. */
  dataSetName: string;
  /** Exactly one member is set. */
  dataSetOrg?: DatasetDetailOrgAttributes;
  /** The length of records in the data set. */
  recordLength?: number;
  /** The location where the data set is stored. */
  location?: string;
  /** The size of the block on disk. */
  blocksize?: number;
  /** The timestamp when the data set was created. */
  creationTime?: Date;
  /** The last time the data set was updated. */
  lastUpdatedTime?: Date;
  /** The last time the data set was referenced. */
  lastReferencedTime?: Date;
  /** File size of the dataset. */
  fileSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataSetDetailsResponseSchema: Schema<GetDataSetDetailsResponse> =
  s.object<GetDataSetDetailsResponse>(
    {
      dataSetName: s.string(),
      dataSetOrg: s.optional(s.lazy(() => datasetDetailOrgAttributesSchema)),
      recordLength: s.optional(s.int()),
      location: s.optional(s.string()),
      blocksize: s.optional(s.int()),
      creationTime: s.optional(s.dateTime()),
      lastUpdatedTime: s.optional(s.dateTime()),
      lastReferencedTime: s.optional(s.dateTime()),
      fileSize: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
