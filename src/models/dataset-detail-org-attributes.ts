import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gdgDetailAttributesSchema, type GdgDetailAttributes } from "./gdg-detail-attributes.js";
import { poDetailAttributesSchema, type PoDetailAttributes } from "./po-detail-attributes.js";
import { psDetailAttributesSchema, type PsDetailAttributes } from "./ps-detail-attributes.js";
import { vsamDetailAttributesSchema, type VsamDetailAttributes } from "./vsam-detail-attributes.js";

/** Exactly one member is set. */
export type DatasetDetailOrgAttributes = {
  vsam?: VsamDetailAttributes;
  gdg?: GdgDetailAttributes;
  po?: PoDetailAttributes;
  ps?: PsDetailAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetDetailOrgAttributesSchema: Schema<DatasetDetailOrgAttributes> =
  s.object<DatasetDetailOrgAttributes>(
    {
      vsam: s.optional(s.lazy(() => vsamDetailAttributesSchema)),
      gdg: s.optional(s.lazy(() => gdgDetailAttributesSchema)),
      po: s.optional(s.lazy(() => poDetailAttributesSchema)),
      ps: s.optional(s.lazy(() => psDetailAttributesSchema)),
    },
    { additionalProperties: s.json() },
  );
