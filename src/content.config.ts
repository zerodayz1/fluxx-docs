import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { z } from "astro/zod";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Set by scripts/import-upstream.mjs: where the page came from.
        upstream: z.string().optional(),
        // The rest are upstream's own fields, kept so its pages load unchanged.
        beta: z.boolean().default(false),
        keywords: z.array(z.string()).optional(),
        questions: z.array(z.string()).optional(),
        requires: z.record(z.string(), z.string()).optional(),
      }),
    }),
  }),
};
