import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetSummarySchema, type DataSetSummary } from "./data-set-summary.js";

export type ListDataSetsResponse = {
  /**
   * The list of data sets, containing information including the creation time, the data set name,
   * the data set organization, the data set format, and the last time the data set was referenced
   * or updated.
   */
  dataSets: DataSetSummary[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDataSetsResponseSchema: Schema<ListDataSetsResponse> = s.object<ListDataSetsResponse>(
  {
    dataSets: s.array(s.lazy(() => dataSetSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
