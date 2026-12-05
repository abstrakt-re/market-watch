import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Mirrors FinWatcher's MarketWatchSignal and MarketWatchBrief, checking only what the
// pages rely on. FinWatcher enforces the rest before it publishes.
const signal = z.object({
  id: z.uuid(),
  rank: z.int().min(1),
  title: z.string().min(1),
  thesis: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

const brief = z.object({
  // Requires an offset, so the time never depends on the build machine's zone.
  generated_at: z.iso.datetime({ offset: true }).transform((value) => new Date(value)),
  signals: z.array(signal),
});

// English briefs only: `?` matches one character, so YYYY-MM-DD.zh.json doesn't match.
const briefs = defineCollection({
  loader: glob({ pattern: "????-??-??.json", base: "./public/data/briefs" }),
  schema: brief,
});

const briefsZh = defineCollection({
  loader: glob({
    pattern: "????-??-??.zh.json",
    base: "./public/data/briefs",
    generateId: ({ entry }) => entry.replace(".zh.json", ""),
  }),
  schema: brief,
});

export const collections = { briefs, briefsZh };
