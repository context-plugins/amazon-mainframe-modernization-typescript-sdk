import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchJobDefinitionSchema, type BatchJobDefinition } from "./batch-job-definition.js";

export type ListBatchJobDefinitionsResponse = {
  /** The list of batch job definitions. */
  batchJobDefinitions: BatchJobDefinition[];
  /**
   * If there are more items to return, this contains a token that is passed to a subsequent call to
   * this operation to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBatchJobDefinitionsResponseSchema: Schema<ListBatchJobDefinitionsResponse> =
  s.object<ListBatchJobDefinitionsResponse>(
    {
      batchJobDefinitions: s.array(s.lazy(() => batchJobDefinitionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
