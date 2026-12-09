import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gdgAttributesSchema, type GdgAttributes } from "./gdg-attributes.js";
import { poAttributesSchema, type PoAttributes } from "./po-attributes.js";
import { psAttributesSchema, type PsAttributes } from "./ps-attributes.js";
import { vsamAttributesSchema, type VsamAttributes } from "./vsam-attributes.js";

/** Exactly one member is set. */
export type DatasetOrgAttributes = {
  vsam?: VsamAttributes;
  gdg?: GdgAttributes;
  po?: PoAttributes;
  ps?: PsAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetOrgAttributesSchema: Schema<DatasetOrgAttributes> = s.object<DatasetOrgAttributes>(
  {
    vsam: s.optional(s.lazy(() => vsamAttributesSchema)),
    gdg: s.optional(s.lazy(() => gdgAttributesSchema)),
    po: s.optional(s.lazy(() => poAttributesSchema)),
    ps: s.optional(s.lazy(() => psAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
