import { z } from "zod";

/**
 * Schemas for every piece of curated rules data. The data files are plain TypeScript so the app
 * pays no parse cost at runtime; `data.test.ts` validates them against these schemas so a rule
 * without a source, section, official URL or verification date can never ship.
 */

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "verifiedOn must be an ISO date");
const httpsUrl = z.url().refine((u) => u.startsWith("https://"), "official URLs must be https");

/** A citation attached to a rule, a calculator or a toxidrome feature. */
export const CitationSchema = z.object({
  id: z.string().min(1),
  /** Document title (or journal citation). */
  source: z.string().min(5),
  /** Exact section / table / page used. */
  section: z.string().min(2),
  url: httpsUrl,
  doi: z.string().nullable().optional(),
  verifiedOn: isoDate,
  /** Who publishes it, for the attribution table. */
  publisher: z.string().min(2),
});
export type Citation = z.infer<typeof CitationSchema>;

export const AGENT_IDS = [
  "opioid",
  "benzodiazepine",
  "barbiturate",
  "sympathomimetic",
  "antimuscarinic",
  "cholinesterase-inhibitor",
  "serotonergic",
  "dopamine-antagonist",
  "salicylate",
  "tca",
  "sodium-channel-blocker",
  "ethylene-glycol",
  "methanol",
  "methemoglobin-inducer",
  "cyanide",
  "carbon-monoxide",
  "acetaminophen",
  "iron",
  "digoxin",
  "sulfonylurea",
  "calcium-channel-blocker",
  "beta-blocker",
  "isoniazid",
  "local-anesthetic",
  "heparin",
  "warfarin",
  "dabigatran",
  "factor-xa-inhibitor",
  "methotrexate",
  "lead",
  "arsenic-mercury",
  "hydrofluoric-acid",
  "malignant-hyperthermia-trigger",
] as const;
export const AgentIdSchema = z.enum(AGENT_IDS);
export type AgentId = z.infer<typeof AgentIdSchema>;

export const LabelSchema = z.object({
  title: z.string().min(5),
  setId: z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
  url: httpsUrl.refine((u) => u.startsWith("https://dailymed.nlm.nih.gov/"), "DailyMed URL"),
  labelDate: z.string().min(4),
  indicationSection: z.string().min(3),
  indicationSummary: z.string().min(10),
  dosingSection: z.string().nullable(),
  /** Verbatim label text, or null when the label has no dose for the toxicology use. */
  dosingQuote: z.string().nullable(),
  dosingContext: z.string().optional(),
  contraindicationsSection: z.string().min(3),
  contraindicationsSummary: z.string().min(3),
  keyCautions: z.array(z.string().min(10)).min(1),
});

export const OffLabelSchema = z.object({
  use: z.string().min(3),
  source: z.string().min(5),
  citation: z.string().min(10),
  doi: z.string().nullable(),
  url: httpsUrl,
  section: z.string().nullable(),
  doseText: z.string().nullable(),
  summary: z.string().min(10),
});

export const AntidoteSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(3),
    brandExamples: z.array(z.string()),
    status: z.enum(["label", "off-label", "mixed"]),
    poisonings: z.array(z.string()).min(1),
    agents: z.array(AgentIdSchema).min(1),
    market: z
      .object({ status: z.literal("withdrawn"), note: z.string().min(10), url: httpsUrl })
      .optional(),
    label: LabelSchema.nullable(),
    offLabel: z.array(OffLabelSchema),
    verifiedOn: isoDate,
  })
  .superRefine((a, ctx) => {
    if (a.status !== "label" && a.offLabel.length === 0) {
      ctx.addIssue({ code: "custom", message: `${a.id}: off-label use needs a cited source` });
    }
    if (!a.label && a.offLabel.length === 0) {
      ctx.addIssue({ code: "custom", message: `${a.id}: needs a label or a cited source` });
    }
  });
export type Antidote = z.infer<typeof AntidoteSchema>;
export type OffLabelUse = z.infer<typeof OffLabelSchema>;
