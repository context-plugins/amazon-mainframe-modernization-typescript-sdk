import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GdgAttributes = {
  /** The maximum number of generation data sets, up to 255, in a GDG. */
  limit?: number;
  /** The disposition of the data set in the catalog. */
  rollDisposition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gdgAttributesSchema: Schema<GdgAttributes> = s.object<GdgAttributes>(
  {
    limit: s.optional(s.int()),
    rollDisposition: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
