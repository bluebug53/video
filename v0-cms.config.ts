import { z } from "zod";
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";

const listingSchema = defaultSchema.extend({
  district: z.enum(["Kadıköy", "Maltepe"]),
  neighborhood: z.string().min(1),
  monthlyRent: z.number().positive(),
  bedrooms: z.number().int().nonnegative(),
  bathrooms: z.number().int().positive(),
  area: z.number().positive(),
  homeType: z.enum(["Daire", "Rezidans"]),
  image: fields.image().optional(),
});

export default defineConfig({
  collections: {
    listings: defineCollection({
      label: "Kiralık evler",
      schema: listingSchema,
    }),
  },
});
