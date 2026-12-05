/**
 * Antidote reference cards. GENERATED from verified research notes, then reviewed by hand.
 * Every label field was copied from the FDA label (DailyMed / openFDA) named in `label`;
 * `dosingQuote` is verbatim label text ("..." marks elisions). Off-label entries cite the
 * guideline or review they come from. A null dose means "See label / consult poison center".
 * Do not add a dose here without a citation: see CONTRIBUTING.md.
 */
import type { Antidote } from "./schema";

export const ANTIDOTES: readonly Antidote[] = [
  {
    id: "naloxone",
    name: "Naloxone hydrochloride",
    brandExamples: [],
    status: "label",
    poisonings: ["opioid"],
    agents: ["opioid"],
    label: {
      title: "NALOXONE HYDROCHLORIDE INJECTION, SOLUTION [HOSPIRA, INC.]",
      setId: "8535cc84-ad4a-4d67-8480-fb5a2e3406f8",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8535cc84-ad4a-4d67-8480-fb5a2e3406f8",
      labelDate: "SPL effective 2026-05-27 (version 35; DailyMed published May 28, 2026)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label, unnumbered)",
      indicationSummary:
        "Indicated for complete or partial reversal of opioid depression, including respiratory depression, from natural and synthetic opioids, and for diagnosis of suspected or known acute opioid overdosage.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION - Usage in Adults: Opioid Overdose - Known or Suspected; Usage in Pediatric Population",
      dosingQuote:
        "An initial dose of 0.4 mg to 2 mg of naloxone hydrochloride may be administered intravenously. If the desired degree of counteraction and improvement in respiratory functions is not obtained, it may be repeated at 2 to 3 minute intervals. If no response is observed after 10 mg of naloxone hydrochloride have been administered, the diagnosis of opioid induced or partial opioid induced toxicity should be questioned. ... The usual initial dose in pediatric patients is 0.01 mg/kg body weight given I.V. If this dose does not result in the desired degree of clinical improvement, a subsequent dose of 0.1 mg/kg body weight may be administered.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Known hypersensitivity to naloxone hydrochloride or any other ingredient in the formulation.",
      keyCautions: [
        "May precipitate acute opioid withdrawal in physically dependent patients, including neonates of dependent mothers (WARNINGS - Drug Dependence)",
        "Duration of some opioids exceeds that of naloxone; keep under continued surveillance and repeat doses as needed (WARNINGS - Repeat Administration)",
        "Not effective for non-opioid respiratory depression; reversal of buprenorphine/partial agonists may be incomplete or need higher doses (WARNINGS - Respiratory Depression Due to Other Drugs)",
        "Abrupt reversal has been associated with hypertension, ventricular arrhythmias, pulmonary edema, seizures and cardiac arrest; caution in pre-existing cardiac disease (PRECAUTIONS - General)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "acetylcysteine",
    name: "Acetylcysteine",
    brandExamples: ["Acetadote"],
    status: "label",
    poisonings: ["acetaminophen"],
    agents: ["acetaminophen"],
    label: {
      title: "ACETADOTE (ACETYLCYSTEINE) INJECTION, SOLUTION [CUMBERLAND PHARMACEUTICALS INC.]",
      setId: "472f158a-5ab9-4308-8e49-1116e6ea3d39",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=472f158a-5ab9-4308-8e49-1116e6ea3d39",
      labelDate: "SPL effective 2025-04-30 (version 17; DailyMed published Jul 30, 2025)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "IV antidote to prevent or lessen hepatic injury after a potentially hepatotoxic acetaminophen ingestion, for adults and children weighing 5 kg or more, after either acute ingestion or repeated supratherapeutic ingestion (RSI).",
      dosingSection:
        "2.5 Recommended Dosage for Acute Acetaminophen Ingestion (Table 2, Three-Bag Regimen)",
      dosingQuote:
        "The total recommended dosage of ACETADOTE is 300 mg/kg given intravenously as either a three-bag regimen administered as a loading, second, and third dose infused over a total of 21 hours or a two-bag regimen administered as a loading and second dose infused over a total of 20 hours. ... [Table 2] 5 kg** to 20 kg 150 mg/kg 3 mL/kg Infused over 1 hour 50 mg/kg 7 mL/kg Infused over 4 hours 100 mg/kg 14 mL/kg Infused over 16 hours ... 41 kg to 99 kg 150 mg/kg 200 mL 50 mg/kg 500 mL 100 mg/kg 1,000 mL 100 kg or greater*** 15,000 mg 200 mL 5,000 mg 500 mL 10,000 mg 1,000 mL",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "Previous hypersensitivity reaction to acetylcysteine.",
      keyCautions: [
        "Serious hypersensitivity including fatal/life-threatening anaphylaxis, usually soon after starting the infusion; stop infusion for severe reactions; may cautiously restart after treatment once acute symptoms resolve; monitor asthmatics closely (5.1)",
        "Isolated flushing/erythema 30-60 minutes into infusion often resolves despite continued infusion (5.1)",
        "Fluid overload with risk of hyponatremia, seizure and death; adjust total volume for patients under 40 kg or on fluid restriction and use recommended dilutions (5.2)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "fomepizole",
    name: "Fomepizole",
    brandExamples: [],
    status: "label",
    poisonings: ["ethylene glycol", "methanol"],
    agents: ["ethylene-glycol", "methanol"],
    label: {
      title: "FOMEPIZOLE INJECTION, SOLUTION [ZYDUS PHARMACEUTICALS USA INC.]",
      setId: "256910fe-91f2-48f6-b0b4-55edc52dacd4",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=256910fe-91f2-48f6-b0b4-55edc52dacd4",
      labelDate: "SPL effective 2025-11-20 (version 8; DailyMed published Nov 21, 2025)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label, unnumbered)",
      indicationSummary:
        "Antidote for ethylene glycol (e.g., antifreeze) or methanol poisoning, including suspected ingestion, used alone or together with hemodialysis.",
      dosingSection: "DOSAGE AND ADMINISTRATION - Dosing of fomepizole; Dosage with Renal Dialysis",
      dosingQuote:
        "A loading dose of 15 mg/kg should be administered, followed by doses of 10 mg/kg every 12 hours for 4 doses, then 15 mg/kg every 12 hours thereafter until ethylene glycol or methanol concentrations are undetectable or have been reduced below 20 mg/dL, and the patient is asymptomatic with normal pH. All doses should be administered as a slow intravenous infusion over 30 minutes ... Fomepizole Injection is dialyzable and the frequency of dosing should be increased to every 4 hours during hemodialysis.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Documented serious hypersensitivity to fomepizole or other pyrazoles.",
      keyCautions: [
        "Do not give undiluted or as a bolus (venous irritation/phlebosclerosis); dilute in at least 100 mL NS or D5W and infuse over 30 minutes (PRECAUTIONS - General; DOSAGE AND ADMINISTRATION - Administration)",
        "Do not use polycarbonate syringes or polycarbonate-containing needles; fomepizole can compromise them (PRECAUTIONS - General)",
        "Consider hemodialysis for renal failure, significant/worsening metabolic acidosis, or ethylene glycol/methanol concentration of 50 mg/dL or more (DOSAGE AND ADMINISTRATION - Hemodialysis)",
        "Mutual interaction with ethanol (each slows the other's elimination); monitor transaminases and eosinophils with repeated dosing (PRECAUTIONS - Drug Interactions; Laboratory Tests)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "atropine",
    name: "Atropine sulfate",
    brandExamples: [],
    status: "label",
    poisonings: ["organophosphate", "carbamate", "nerve agent", "muscarinic mushroom"],
    agents: ["cholinesterase-inhibitor"],
    label: {
      title: "ATROPINE SULFATE INJECTION, SOLUTION [HOSPIRA, INC.]",
      setId: "ad8916e7-206e-409e-2582-30d072845dd4",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ad8916e7-206e-409e-2582-30d072845dd4",
      labelDate: "SPL effective 2026-05-18 (version 31 per SPL XML)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Muscarinic antagonist for temporary blockade of severe or life-threatening muscarinic effects, explicitly including use as an antidote for organophosphorus or muscarinic mushroom poisoning.",
      dosingSection: "2.2 Adult Dosage (Table 1); 2.3 Pediatric Dosage",
      dosingQuote:
        "Antidote for organophosphorus or muscarinic mushroom poisoning: Initial single dose of 2 mg to 3 mg, repeated every 20-30 minutes ... Organophosphorus or muscarinic mushroom poisoning 2 to 3 mg 20-30 minutes ... 2.3 Pediatric Dosage Dosing in pediatric populations has not been well studied. Usual initial dose is 0.01 to 0.03 mg/kg.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "None listed.",
      keyCautions: [
        "Tachycardia: in coronary artery disease restrict total dose to 2-3 mg (max 0.03-0.04 mg/kg) when recurrent use is essential (5.1)",
        "May precipitate acute glaucoma (5.2)",
        "May convert partial pyloric stenosis to complete obstruction and cause complete urinary retention in prostatic hypertrophy (5.3, 5.4)",
        "Inspissated bronchial secretions/viscid plugs in chronic lung disease (5.5)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "pralidoxime",
    name: "Pralidoxime chloride",
    brandExamples: ["Protopam Chloride"],
    status: "label",
    poisonings: ["organophosphate", "nerve agent", "anticholinesterase drug overdose"],
    agents: ["cholinesterase-inhibitor"],
    label: {
      title:
        "PROTOPAM CHLORIDE (PRALIDOXIME CHLORIDE) INJECTION, POWDER, LYOPHILIZED, FOR SOLUTION [BAXTER HEALTHCARE CORPORATION]",
      setId: "2741d8fd-51c2-46be-880b-99f2b20a6137",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2741d8fd-51c2-46be-880b-99f2b20a6137",
      labelDate: "SPL effective 2026-04-01 (version 15); label text 'Rev: April 2026'",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label, unnumbered)",
      indicationSummary:
        "Antidote for poisoning by organophosphate-class pesticides and chemicals (e.g., nerve agents) with anticholinesterase activity, and for control of overdosage of anticholinesterase drugs used for myasthenia gravis; principal targets are muscle weakness and respiratory depression.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION - ADULT INTRAVENOUS DOSING / ADULT INTRAMUSCULAR DOSING",
      dosingQuote:
        "Inject an initial dose of 1000 to 2000 mg of PROTOPAM Chloride, preferably as an infusion in 100 mL of normal saline, over a 15- to 30-minute period. ... A second dose of 1000 to 2000 mg may be indicated after about one hour if muscle weakness has not been relieved. Additional doses may be given every 10-12 hours if muscle weakness persists. ... The intermittent infusion rate should not exceed 200 mg/minute.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "No known absolute contraindications; relative contraindications include known hypersensitivity and situations where risk clearly outweighs benefit.",
      keyCautions: [
        "Not effective for phosphorus, inorganic phosphates or organophosphates lacking anticholinesterase activity; not indicated for carbamate poisoning as it may increase carbaryl toxicity (WARNINGS)",
        "Rapid IV infusion can transiently worsen cholinergic effects (tachycardia, cardiac arrest, laryngospasm, muscle rigidity/paralysis); do not exceed 200 mg/minute (PRECAUTIONS - General)",
        "May precipitate myasthenic crisis when treating overdose in myasthenia gravis; reduce dose in renal insufficiency (PRECAUTIONS - General)",
        "Give after atropine effects are apparent; atropine should not be given with significant hypoxia (DOSAGE AND ADMINISTRATION)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "physostigmine",
    name: "Physostigmine salicylate",
    brandExamples: [],
    status: "label",
    poisonings: ["anticholinergic"],
    agents: ["antimuscarinic"],
    label: {
      title: "PHYSOSTIGMINE SALICYLATE INJECTION [AKORN]",
      setId: "a7d04b2c-fe34-480d-8f7c-7cbcf447a70b",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7d04b2c-fe34-480d-8f7c-7cbcf447a70b",
      labelDate:
        "Rev. 10/22; SPL effective 2022-09-13 (DailyMed version 6, published Dec 12, 2022)",
      indicationSection: "INDICATIONS AND USAGE",
      indicationSummary:
        "Reverses the central nervous system effects of clinical or toxic doses of drugs that produce the anticholinergic syndrome.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION: OVERDOSAGE OF DRUGS THAT CAUSE ANTICHOLINERGIC / PEDIATRIC DOSAGE",
      dosingQuote:
        "OVERDOSAGE OF DRUGS THAT CAUSE ANTICHOLINERGIC: 2.0 mg intramuscularly or INTRAVENOUSLY AT SLOW CONTROLLED RATE (SEE ABOVE). Dosage may be repeated if life threatening signs, such as arrhythmia, convulsions or coma occurs. PEDIATRIC DOSAGE: Recommended dosage is 0.02 mg/kg; intramuscularly or by slow intravenous injection, no more than 0.5 mg per minute. If the toxic effects persist, and there is no sign of cholinergic effects, the dosage may be repeated at 5 to 10 minute intervals until a therapeutic effect is obtained or a maximum of 2 mg dosage is attained.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Do not use with asthma, gangrene, diabetes, cardiovascular disease, mechanical intestinal or urogenital obstruction, any vagotonic state, or in patients receiving choline esters or depolarizing neuromuscular blockers (decamethonium, succinylcholine).",
      keyCautions: [
        "Give IV slowly, no more than 1 mg per minute; rapid injection can cause bradycardia, hypersalivation with respiratory difficulty, and convulsions (WARNINGS).",
        "Stop if excessive salivation, emesis, urination or defecation occur; reduce the dose for excessive sweating or nausea; overdose can cause cholinergic crisis (WARNINGS).",
        "Keep atropine sulfate injection at hand as the antagonist/antidote (PRECAUTIONS).",
        "Contains sodium bisulfite, which can cause allergic-type reactions including anaphylaxis and asthmatic episodes (WARNINGS).",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "flumazenil",
    name: "Flumazenil",
    brandExamples: [],
    status: "label",
    poisonings: ["benzodiazepine"],
    agents: ["benzodiazepine"],
    label: {
      title: "FLUMAZENIL INJECTION, SOLUTION [HIKMA PHARMACEUTICALS USA INC.]",
      setId: "436f5616-9626-4b6a-9deb-2986444179d0",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=436f5616-9626-4b6a-9deb-2986444179d0",
      labelDate: "SPL effective 2024-06-21 (DailyMed version 9, published Jun 24, 2024)",
      indicationSection: "INDICATIONS AND USAGE",
      indicationSummary:
        "In adults, indicated for complete or partial reversal of benzodiazepine sedation (general anesthesia or procedural sedation) and for managing benzodiazepine overdose. In children aged 1 to 17 it is indicated only for reversing benzodiazepine conscious sedation, not for overdose.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION: Management of Suspected Benzodiazepine Overdose in Adult Patients",
      dosingQuote:
        "For initial management of a known or suspected benzodiazepine overdose, the recommended initial dose of flumazenil injection is 0.2 mg (2 mL) administered intravenously over 30 seconds. If the desired level of consciousness is not obtained after waiting 30 seconds, a further dose of 0.3 mg (3 mL) can be administered over another 30 seconds. Further doses of 0.5 mg (5 mL) can be administered over 30 seconds at 1-minute intervals up to a cumulative dose of 3 mg. ... In the event of resedation, repeated doses may be given at 20-minute intervals if needed.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Known hypersensitivity to flumazenil or benzodiazepines; patients given a benzodiazepine to control a potentially life-threatening condition (e.g., intracranial pressure or status epilepticus); patients showing signs of serious cyclic antidepressant overdose.",
      keyCautions: [
        "BOXED WARNING: flumazenil use has been associated with seizures, most often in patients on long-term benzodiazepine sedation or in overdoses with signs of serious cyclic antidepressant toxicity; individualize the dose and be ready to manage seizures (Boxed Warning).",
        "Do not give in serious cyclic antidepressant poisoning (motor abnormalities, wide QRS or ventricular dysrhythmia, anticholinergic signs, cardiovascular collapse), or when seizures from any cause are likely; it has no known benefit in the seriously ill mixed-overdose patient other than reversing sedation (WARNINGS: Risk of Seizures).",
        "Resedation and hypoventilation can recur after flumazenil wears off; monitor overdose patients until stable and resedation is unlikely (WARNINGS: Hypoventilation; PRECAUTIONS: Return of Sedation).",
        "Use caution where benzodiazepine dependence is likely (ICU, alcohol or drug dependence) because convulsions or withdrawal may be precipitated; secure airway and IV access before dosing (PRECAUTIONS).",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "sodium-bicarbonate",
    name: "Sodium bicarbonate injection",
    brandExamples: [],
    status: "mixed",
    poisonings: [
      "barbiturate",
      "salicylate",
      "methanol",
      "tricyclic antidepressant",
      "sodium channel blocker",
    ],
    agents: ["tca", "sodium-channel-blocker", "salicylate", "methanol", "barbiturate"],
    label: {
      title: "SODIUM BICARBONATE INJECTION, SOLUTION [HOSPIRA, INC.]",
      setId: "084f5572-8c1f-4802-b179-ca0cc838fc68",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=084f5572-8c1f-4802-b179-ca0cc838fc68",
      labelDate: "SPL effective 2026-03-09 (DailyMed version 7, published Mar 11, 2026)",
      indicationSection: "INDICATIONS AND USAGE",
      indicationSummary:
        "Besides metabolic acidosis, the label lists treatment of certain drug intoxications: barbiturates (to dissociate the barbiturate-protein complex), salicylate poisoning, and methyl alcohol poisoning. It also lists hemolytic reactions that need urinary alkalinization. Sodium-channel-blocker or tricyclic antidepressant cardiotoxicity is not mentioned.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION (general metabolic acidosis dosing; the label gives no intoxication-specific dose)",
      dosingQuote:
        "In cardiac arrest, a rapid intravenous dose of one to two 50 mL vials (44.6 to 100 mEq) may be given initially and continued at a rate of 50 mL (44.6 to 50 mEq) every 5 to 10 minutes if necessary (as indicated by arterial pH and blood gas monitoring) to reverse the acidosis. ... In less urgent forms of metabolic acidosis, Sodium Bicarbonate Injection may be added to other intravenous fluids. The amount of bicarbonate to be given to older children and adults over a four-to-eight-hour period is approximately 2 to 5 mEq/kg of body weight",
      dosingContext:
        "Label dose shown is the general cardiac arrest and metabolic acidosis dosing. The label lists some drug intoxications but gives no poisoning-specific dose.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Patients losing chloride through vomiting or continuous GI suction, and patients on diuretics known to cause hypochloremic alkalosis.",
      keyCautions: [
        "The sodium load can cause fluid or solute overload and pulmonary edema; use great care, if at all, in heart failure, severe renal insufficiency, or edematous sodium-retaining states; avoid extravasation (WARNINGS).",
        "Correct hypokalemia and hypocalcemia before or during infusion; potassium depletion predisposes to metabolic alkalosis and low calcium to carpopedal spasm as pH rises; give in fractional doses with lab monitoring to avoid alkalosis (PRECAUTIONS).",
        "In neonates and children under 2, rapid hypertonic injection can cause hypernatremia, a fall in CSF pressure and intracranial hemorrhage; limit to no more than 8 mEq/kg/day, and 4.2% may be preferred (PRECAUTIONS: Pediatric).",
        "Incompatible with norepinephrine and dobutamine; may precipitate with calcium-containing solutions (PRECAUTIONS: Drug Interactions).",
      ],
    },
    offLabel: [
      {
        use: "QRS widening / cardiotoxicity from tricyclic antidepressants and other sodium channel blockers",
        source:
          "A Literature Review of the Use of Sodium Bicarbonate for the Treatment of QRS Widening (narrative review, Journal of Medical Toxicology)",
        citation:
          "Bruccoleri RE, Burns MM. A Literature Review of the Use of Sodium Bicarbonate for the Treatment of QRS Widening. J Med Toxicol. 2016;12(1):121-129.",
        doi: "10.1007/s13181-015-0483-y",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4781799",
        section:
          "Sodium Bicarbonate as a Treatment for Sodium Channel Blockade > Method of Administration; Discussion",
        doseText:
          "boluses of a 1 mEq per 1 mL (8.4 %) solution at a quantity of 1–2 mEq/kg ... to obtain a serum pH of 7.45–7.55 and an infusion of 150 mEq mixed with 1 L of 5 % dextrose in water at a rate to maintain that pH",
        summary:
          "Reviews the mechanisms and clinical use of hypertonic sodium bicarbonate for QRS widening after tricyclic antidepressant and other sodium-channel-blocker poisoning. Commonly cited regimens are a 1-2 mEq/kg bolus of 8.4% solution (adults often 50-100 mEq; children 1-2 mEq/kg), then an infusion of 150 mEq in 1 L D5W titrated to a serum pH of about 7.45-7.55. These are protocols reported in the literature, not a graded guideline recommendation.",
      },
      {
        use: "Cardiac arrest or life-threatening toxicity from sodium channel blockers (including tricyclic antidepressants)",
        source:
          "2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning",
        citation:
          "Lavonas EJ, Akpunonu PD, Arens AM, Babu KM, Cao D, Hoffman RS, Hoyte CO, Mazer-Amirshahi ME, Stolbach A, St-Onge M, Thompson TM, Wang GS, Hoover AV, Drennan IR; American Heart Association. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning: An Update to the American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2023;148(16):e149-e184.",
        doi: "10.1161/CIR.0000000000001161",
        url: "https://pubmed.ncbi.nlm.nih.gov/37721023/",
        section: null,
        doseText: null,
        summary:
          "AHA guideline with structured evidence reviews covering sodium channel antagonist (sodium channel blocker) poisoning; per the abstract, it addresses the role of sodium bicarbonate. The exact recommendation wording, class and level of evidence, and any dose could not be verified.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "hydroxocobalamin",
    name: "Hydroxocobalamin for injection",
    brandExamples: ["CYANOKIT"],
    status: "label",
    poisonings: ["cyanide", "smoke inhalation (suspected cyanide)"],
    agents: ["cyanide"],
    label: {
      title:
        "CYANOKIT (HYDROXOCOBALAMIN) INJECTION, POWDER, LYOPHILIZED, FOR SOLUTION [BTG INTERNATIONAL INC.]",
      setId: "d56fcc8d-bd64-46ab-b0c0-2124bd745a6b",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d56fcc8d-bd64-46ab-b0c0-2124bd745a6b",
      labelDate: "SPL effective 2023-04-27 (DailyMed published May 04, 2023)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Treats known or suspected cyanide poisoning, including suspected cyanide toxicity in victims of smoke inhalation from enclosed-space fires.",
      dosingSection: "2.2 Recommended Dosing",
      dosingQuote:
        "The starting dose of hydroxocobalamin for adults is 5 g administered as an intravenous infusion over 15 minutes (approximately 15 mL/min). Administration of the entire vial constitutes a complete starting dose. Depending upon the severity of the poisoning and the clinical response, a second dose of 5 g may be administered by intravenous infusion for a total dose of 10 g. The rate of infusion for the second dose may range from 15 minutes (for patients in extremis) to two hours, as clinically indicated.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "None.",
      keyCautions: [
        "Hypersensitivity, including anaphylaxis and angioedema; consider alternatives if the patient has had anaphylaxis to hydroxocobalamin or cyanocobalamin (5.2).",
        "Acute renal failure with acute tubular necrosis and urine calcium oxalate crystals has been reported; monitor renal function (BUN, creatinine) for 7 days (5.3).",
        "Blood pressure can rise substantially (>=180 systolic or >=110 diastolic in 18-28% of healthy volunteers); monitor blood pressure during treatment (5.4).",
        "The deep red color interferes with colorimetric lab tests and can make hemodialysis machines shut down; give airway, oxygen and circulatory support without delay (5.5, 5.1).",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "methylene-blue",
    name: "Methylene blue injection",
    brandExamples: ["PROVAYBLUE"],
    status: "label",
    poisonings: ["methemoglobinemia (acquired, drug/toxin-induced)"],
    agents: ["methemoglobin-inducer"],
    label: {
      title: "PROVAYBLUE (METHYLENE BLUE) INJECTION [AMERICAN REGENT, INC.]",
      setId: "4f6848e5-35ed-4046-b13c-3032b5ba3232",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f6848e5-35ed-4046-b13c-3032b5ba3232",
      labelDate:
        "SPL effective 2026-11-18 (DailyMed published Nov 23, 2026); Recent Major Changes: Boxed Warning 11/2023, Indications and Usage 01/2024, Warnings and Precautions 11/2023",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary: "Treats acquired methemoglobinemia in pediatric and adult patients.",
      dosingSection: "2.1 Dosage and Administration",
      dosingQuote:
        "Administer PROVAYBLUE 1 mg/kg intravenously over 5-30 minutes. If the methemoglobin level remains greater than 30% or if clinical signs and symptoms persist, a repeat dose of PROVAYBLUE 1 mg/kg may be given one hour after the first dose. If methemoglobinemia does not resolve after 2 doses of PROVAYBLUE, consider initiating alternative interventions for treatment of methemoglobinemia.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "Severe hypersensitivity to methylene blue or any other thiazine dye; G6PD deficiency (risk of hemolytic anemia).",
      keyCautions: [
        "BOXED WARNING: may cause serious or fatal serotonin syndrome with serotonergic drugs and opioids; avoid with SSRIs, SNRIs, MAOIs and opioids, and advise patients not to take serotonergic drugs within 72 hours after the last dose (Boxed Warning, 5.1).",
        "May not work, or methemoglobinemia may rebound, with aryl amines (e.g., aniline) or dapsone, and in G6PD deficiency; consider other treatments if no response after 2 doses (5.3).",
        "Hemolytic anemia, sometimes delayed by a day or more, may need transfusion; use the fewest doses that work (5.4).",
        "Falsely lowers pulse oximetry readings; confirm oxygen saturation on an arterial sample. Anaphylaxis has occurred with methylene blue class products (5.5, 5.2).",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "digoxin-immune-fab",
    name: "Digoxin immune fab (ovine)",
    brandExamples: ["DigiFab"],
    status: "label",
    poisonings: ["digoxin", "cardiac glycoside"],
    agents: ["digoxin"],
    label: {
      title:
        "DIGIFAB (OVINE DIGOXIN IMMUNE FAB) INJECTION, POWDER, LYOPHILIZED, FOR SOLUTION [BTG INTERNATIONAL INC.]",
      setId: "c05ee6a5-c98b-45f4-83fd-40781639d653",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c05ee6a5-c98b-45f4-83fd-40781639d653",
      labelDate: "2026-09-29 (SPL effective time; DailyMed published Oct 01, 2026, SPL version 11)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Treatment of life-threatening or potentially life-threatening digoxin toxicity or overdose, including known ingestion of fatal amounts (10 mg or more in healthy adults; 4 mg or more than 0.1 mg/kg in healthy children), chronic toxicity with high steady-state levels, or life-threatening manifestations such as severe ventricular arrhythmias, progressive bradycardia, high-grade heart block unresponsive to atropine, or hyperkalemia above 5.5 mEq/L (adults) / 6 mEq/L (children) with rapidly progressive toxicity.",
      dosingSection: "2.1 Dosage (Summary of Dosing Guidelines; Formula 2)",
      dosingQuote:
        "Acute ingestion of unknown amounts of digoxin and toxicity in the absence of a serum digitalis concentration or estimated ingestion amount ... Administer 20 vials of DIGIFAB. Monitor for volume overload in small (<20 Kg) children. Start with 10 vials followed by an additional 10 vials, if needed, to avoid a febrile reaction. Chronic digoxin toxicity in the absence of a serum digitalis concentration ... Administer 6 vials of DIGIFAB in Adults and Children ≥ 20 Kg. Administer 1 vial of DIGIFAB in Infants and Children < 20 Kg. Acute ingestion of known amounts of digoxin ... Dose (in vials) = Amount of digoxin ingested (in mg) / 0.5 mg/vial ... Dose (in # of vials) = (Serum digoxin concentration in ng/mL)(weight in kg) / 100",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "The label lists no known contraindications.",
      keyCautions: [
        "Serum potassium can fall rapidly after treatment; monitor frequently, especially in the first several hours (5.1)",
        "Patients with poor cardiac function may deteriorate when digoxin's inotropic effect is withdrawn; postpone re-digitalization until Fab is eliminated (days; a week or longer in renal impairment) (5.1)",
        "Anaphylaxis/hypersensitivity possible; higher risk with sheep protein allergy, prior ovine antibody/Fab exposure, or allergy to papain, chymopapain, papaya extracts or bromelain (5.2)",
        "Standard serum digoxin immunoassays become clinically misleading after Fab; in renal failure monitor for prolonged periods for recurrent toxicity (5.3, 5.4)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "octreotide",
    name: "Octreotide acetate injection",
    brandExamples: ["Sandostatin"],
    status: "off-label",
    poisonings: ["sulfonylurea"],
    agents: ["sulfonylurea"],
    label: {
      title:
        "SANDOSTATIN (OCTREOTIDE ACETATE) INJECTION, SOLUTION [NOVARTIS PHARMACEUTICALS CORPORATION]",
      setId: "4e2c9856-1836-49f0-9472-4dbeeb408f39",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39",
      labelDate: "2026-07-22 (SPL effective time; DailyMed published Jul 24, 2026, SPL version 23)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Labeled only for acromegaly, symptomatic treatment of metastatic carcinoid tumors, and VIPoma-associated watery diarrhea. There is no toxicology indication; sulfonylurea-induced hypoglycemia is not mentioned in section 1.",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "Sensitivity to octreotide or any component of the product.",
      keyCautions: [
        "IV use may raise the risk of high-grade/complete AV block; bradycardia, arrhythmias and conduction abnormalities occur; consider cardiac monitoring with IV use (5.1)",
        "Can cause hypoglycemia or hyperglycemia because it inhibits insulin and glucagon secretion; monitor glucose (5.3, 7.2)",
        "Additive heart-rate lowering with bradycardia-inducing drugs such as beta-blockers (7.4)",
        "Cholelithiasis and its complications with ongoing use (5.2)",
      ],
    },
    offLabel: [
      {
        use: "Sulfonylurea-induced (recurrent) hypoglycemia",
        source:
          "Treatment of sulfonylurea and insulin overdose (review, Br J Clin Pharmacol antidote series)",
        citation:
          "Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol. 2016;81(3):496-504.",
        doi: "10.1111/bcp.12822",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4767194/",
        section:
          "Octreotide section; Table 1 'Recommended treatments for hypoglycaemia from sulfonylurea and insulin'",
        doseText:
          "Table 1: s.c. (preferred), i.v.; adult 50–100 μg every 6–12 h prn; paediatric 1–2 μg kg–1 every 6–12 h prn. Text: IV 50 μg bolus followed by an infusion of 25 μg h–1 (1 μg kg–1 h–1 in children).",
        summary:
          "Review recommends octreotide for recurrent hypoglycemia from sulfonylureas (it suppresses sulfonylurea-stimulated insulin release), alongside dextrose, given subcutaneously (preferred) or IV; the review states octreotide should initially be given for 12 h.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "glucagon",
    name: "Glucagon for injection",
    brandExamples: ["Glucagon Emergency Kit (Amphastar)"],
    status: "off-label",
    poisonings: ["beta-blocker", "calcium channel blocker"],
    agents: ["beta-blocker", "calcium-channel-blocker"],
    label: {
      title: "GLUCAGON KIT [AMPHASTAR PHARMACEUTICALS, INC.]",
      setId: "8cc40354-b5ac-45b6-a211-93b44444f2a3",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8cc40354-b5ac-45b6-a211-93b44444f2a3",
      labelDate: "2026-08-11 (SPL effective time; DailyMed published Aug 13, 2026, SPL version 4)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Labeled only for severe hypoglycemia in pediatric and adult patients with diabetes (1.1) and as a diagnostic aid to temporarily inhibit GI motility during radiologic exams in adults (1.2). Beta-blocker and calcium channel blocker poisoning are not labeled indications.",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "Pheochromocytoma, insulinoma, known hypersensitivity to glucagon or excipients, and glucagonoma when used as a diagnostic aid.",
      keyCautions: [
        "Pheochromocytoma: catecholamine release may sharply raise blood pressure (5.1)",
        "Insulinoma: exaggerated insulin release can cause hypoglycemia after an initial rise in glucose (5.2)",
        "Ineffective for hypoglycemia without adequate hepatic glycogen (starvation, adrenal insufficiency, chronic hypoglycemia) (5.4)",
        "Patients taking beta-blockers may have a transient increase in pulse and blood pressure (7)",
      ],
    },
    offLabel: [
      {
        use: "Beta-blocker poisoning (bradycardia/shock unresponsive to standard therapy)",
        source:
          "Calcium channel antagonist and beta-blocker overdose: antidotes and adjunct therapies (review, Br J Clin Pharmacol antidote series)",
        citation:
          "Graudins A, Lee HM, Druda D. Calcium channel antagonist and beta-blocker overdose: antidotes and adjunct therapies. Br J Clin Pharmacol. 2016;81(3):453-461.",
        doi: "10.1111/bcp.12763",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4767195/",
        section: "'High-dose glucagon in BB poisoning'; Table 3",
        doseText:
          "The recommended loading dose in poisoning is 5–10 mg in an adult, followed by an infusion from 1 mg h–1 to 10 mg h–1.",
        summary:
          "High-dose glucagon acts mainly as a positive chronotrope, with moderate inotropic benefit. The review places it second-line in beta-blocker poisoning, after optimizing high-dose insulin and catecholamines. Its effect after a bolus lasts 10–15 min, so an infusion is needed. Expect nausea and vomiting, and supply may be too limited to sustain an infusion. Table 3 lists a different infusion range of 2–5 mg h–1.",
      },
      {
        use: "Calcium channel blocker poisoning",
        source:
          "Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults",
        citation:
          "St-Onge M, Anseeuw K, Cantrell FL, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315.",
        doi: "10.1097/CCM.0000000000002087",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5312725/",
        section:
          "Rationale (Therapy for Patients in Cardiac Arrest); Appendix 7 of Supplemental Digital Content 1",
        doseText: null,
        summary:
          "The consensus does NOT recommend or suggest glucagon for CCB poisoning. Its first-line therapies are IV calcium, high-dose insulin and norepinephrine/epinephrine, with incremental high-dose insulin, lipid emulsion and VA-ECMO for refractory cases. It states that 'The rationale for not recommending or suggesting other treatments such as glucagon or methylene blue is available in Appendix 7.' Graudins 2016 notes only case-report support for glucagon in CCB poisoning.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "deferoxamine",
    name: "Deferoxamine mesylate",
    brandExamples: ["Desferal"],
    status: "label",
    poisonings: ["iron"],
    agents: ["iron"],
    label: {
      title:
        "DESFERAL (DEFEROXAMINE MESYLATE) INJECTION, POWDER, LYOPHILIZED, FOR SOLUTION [NOVARTIS PHARMACEUTICALS CORPORATION]",
      setId: "a7174843-5965-49fc-b842-f7eff7b48bbc",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7174843-5965-49fc-b842-f7eff7b48bbc",
      labelDate: "2025-06-17 (SPL effective time; DailyMed published Jun 18, 2025, SPL version 20)",
      indicationSection: "1 INDICATIONS AND USAGE (1.1 Acute Iron Intoxication)",
      indicationSummary:
        "An adjunct to standard measures for treating acute iron intoxication. Also labeled for transfusional iron overload in chronic anemia, but not for primary hemochromatosis.",
      dosingSection:
        "2.1 Recommended Dosage for Treatment of Acute Iron Intoxication for Adults and Pediatric Patients",
      dosingQuote:
        "Intramuscular Administration Use for all patients not in shock. The initial recommended dose of Desferal is 1,000 mg intramuscularly once. If needed based on the clinical response, administer subsequent doses of 500 mg every 4 hours to 12 hours. The maximum recommended daily dose is 6,000 mg in 24 hours. Intravenous Administration Administer Desferal intravenously to patients in a state of cardiovascular collapse and then only by slow infusion. ... The initial recommended IV dose of Desferal is 1,000 mg administered at an infusion rate of up to 15 mg/kg/hr. If needed based on the clinical response administer additional doses of 500 mg over 4 hours to 12 hours at a slower infusion rate of up to 125 mg/hr. The maximum recommended daily dose is 6,000 mg in 24 hours.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "History of hypersensitivity to deferoxamine or its inactive ingredients, including anaphylaxis, and severe renal disease or anuria, since the drug and the iron chelate are excreted renally.",
      keyCautions: [
        "Hypersensitivity reactions, including flushing, urticaria, hypotension and shock, mostly with rapid IV injection; give IM or by slow infusion (5.1)",
        "ARDS after excessively high IV doses in acute iron intoxication; do not exceed recommended daily doses (5.4)",
        "Renal toxicity (acute renal failure, tubular disorders, rising creatinine); monitor creatinine (5.3)",
        "Increased risk of Yersinia and mucormycosis infections, some fatal; stop and treat (5.6)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "dimercaprol",
    name: "Dimercaprol injection (BAL in Oil)",
    brandExamples: ["BAL in Oil"],
    status: "label",
    poisonings: ["arsenic", "gold", "mercury", "lead"],
    agents: ["arsenic-mercury", "lead"],
    label: {
      title: "BAL (DIMERCAPROL) INJECTION [AKORN]",
      setId: "bee9a137-160f-47e8-a551-ca461ae4f51e",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bee9a137-160f-47e8-a551-ca461ae4f51e",
      labelDate:
        "2022-06-20 (SPL effective time; DailyMed published Jul 04, 2022, SPL version 5; label 'BL00N Rev. 05/22')",
      indicationSection: "INDICATIONS (older non-PLR label, unnumbered)",
      indicationSummary:
        "Treatment of arsenic, gold and mercury poisoning, and acute lead poisoning when given together with edetate calcium disodium. Effective for acute mercury-salt poisoning only if started within 1–2 hours; not very effective for chronic mercury poisoning. Should not be used for iron, cadmium or selenium poisoning because the chelates are more toxic.",
      dosingSection: "DOSAGE AND ADMINISTRATION (unnumbered)",
      dosingQuote:
        "By deep intramuscular injection only. For mild arsenic or gold poisoning, 2.5 mg/kg of body weight four times daily for two days, two times on the third day, and once daily thereafter for ten days; for severe arsenic or gold poisoning, 3 mg/kg every four hours for two-days, four times on the third day, then twice daily thereafter for ten days. For mercury poisoning, 5 mg/kg initially, followed by 2.5 mg/kg one or two times daily for ten days. For acute lead encephalopathy, 4 mg/kg body weight is given alone in the first dose and thereafter at four-hour intervals in combination with Edetate Calcium Disodium Injection USP administered at a separate site. ...",
      contraindicationsSection: "CONTRAINDICATIONS (unnumbered)",
      contraindicationsSummary:
        "Contraindicated in most cases of hepatic insufficiency, except postarsenical jaundice. Stop it, or use it only with extreme caution, if acute renal insufficiency develops.",
      keyCautions: [
        "Formulated in peanut oil; use caution in peanut-allergic patients and have anaphylaxis treatment available (PRECAUTIONS)",
        "Alkalinize the urine to protect the kidneys, because the metal complex breaks down in acid. Do not give medicinal iron during therapy (PRECAUTIONS)",
        "Dose-related rise in blood pressure with tachycardia. Fever occurs in about 30% of children, and there is injection-site pain (ADVERSE REACTIONS; WARNINGS)",
        "Doses above 5 mg/kg usually cause vomiting, convulsions and stupor (OVERDOSE)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "succimer",
    name: "Succimer (DMSA) capsules",
    brandExamples: ["Chemet"],
    status: "label",
    poisonings: ["lead"],
    agents: ["lead"],
    label: {
      title: "CHEMET (SUCCIMER) CAPSULE [RECORDATI RARE DISEASES, INC.]",
      setId: "62035612-9505-3a3f-1ac8-e2dbd711d24e",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=62035612-9505-3a3f-1ac8-e2dbd711d24e",
      labelDate: "2025-07-10 (SPL effective time; DailyMed published Jul 14, 2025, SPL version 10)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Oral chelator for lead poisoning in pediatric patients aged 1 year and older with blood lead levels above 45 mcg/dL.",
      dosingSection: "2.2 Recommended Dosage",
      dosingQuote:
        "The recommended dosage of CHEMET for pediatric patients with lead poisoning is 10 mg/kg or 350 mg/m2 orally every 8 hours for five days followed by 10 mg/kg or 350 mg/m2 orally every 12 hours for an additional 14 days ... Initiation of therapy at higher doses is not recommended. The total treatment course consists of 19 days.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "History of hypersensitivity reaction to succimer, including mucocutaneous vesicular eruptions, urticaria and angioedema.",
      keyCautions: [
        "Rash (about 4%), mucocutaneous vesicular eruptions and hypersensitivity, which may increase with repeat courses; interrupt treatment if they occur (5.1)",
        "Neutropenia: check CBC (ANC > 1500/mcL before starting); interrupt if ANC < 1200/mcL; watch for infection (5.2)",
        "Hepatic toxicity: monitor ALT/AST and interrupt if above 5 times ULN (5.3)",
        "May cause fetal harm; contraception during treatment and for 14 days after (5.4)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "calcium-gluconate",
    name: "Calcium gluconate injection",
    brandExamples: [],
    status: "off-label",
    poisonings: ["calcium channel blocker", "hydrofluoric acid", "beta-blocker"],
    agents: ["calcium-channel-blocker", "hydrofluoric-acid"],
    label: {
      title: "CALCIUM GLUCONATE (CALCIUM GLUCONATE) INJECTION, SOLUTION [FRESENIUS KABI USA, LLC]",
      setId: "1aaf5c76-e526-4d8b-887e-cc3c4f39cc8b",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1aaf5c76-e526-4d8b-887e-cc3c4f39cc8b",
      labelDate: "SPL effective 2024-08-21 (DailyMed published Sep 05, 2024, version 1)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Labeled only for acute symptomatic hypocalcemia in adults and children; no poisoning indication. Toxicology uses (calcium channel blocker, beta-blocker, hydrofluoric acid) are off-label.",
      dosingSection:
        "2.1 Important Administration Instructions; 2.2 Recommended Dosage (Table 1) - for hypocalcemia",
      dosingQuote:
        "For bolus intravenous administration: Dilute the dose ... of Calcium Gluconate Injection in 5% dextrose or normal saline to a concentration of 10-50 mg/mL prior to administration. Administer the dose slowly and DO NOT exceed an infusion rate of 200 mg/minute in adults or 100 mg/minute in pediatric patients, including neonates. ... [Table 1] Adult: Initial Dose 1000 - 2000 mg; Subsequent Doses (if needed) Bolus 1000 - 2000 mg every 6 hours; Continuous Infusion Initiate at 5.4 - 21.5 mg/kg/hour",
      dosingContext:
        "Label dose shown is for its only labeled use, acute symptomatic hypocalcemia. The label has no poisoning dose.",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "Hypercalcemia; neonates (28 days or younger) receiving ceftriaxone.",
      keyCautions: [
        "Arrhythmias with concomitant cardiac glycosides; avoid in patients on digoxin, or give slowly in small amounts with close ECG monitoring (5.1)",
        "Fatal ceftriaxone-calcium precipitates in neonates; never co-administer via the same line/Y-site (5.2)",
        "Tissue necrosis and calcinosis cutis, with or without extravasation; give via secure IV line (5.3)",
        "Hypotension, bradycardia and arrhythmias with rapid administration; dilute, infuse slowly, monitor ECG (5.4)",
      ],
    },
    offLabel: [
      {
        use: "calcium channel blocker poisoning",
        source:
          "Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults",
        citation:
          "St-Onge M, Anseeuw K, Cantrell FL, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315.",
        doi: "10.1097/CCM.0000000000002087",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5312725/",
        section:
          "Abstract, Data Synthesis rec. 2 (first-line IV calcium, 1D) and rec. 5 (IV calcium in cardiac arrest, 1D); full-text IV calcium discussion",
        doseText:
          "When 10% calcium gluconate is given, notably to minimize peripheral vein irritation, the dose regimen frequently used is 30-60 mL (3-6 g) every 10-20 minutes or an infusion at 0.6-1.2 mL/kg/hr (0.06-0.12 g/kg/hr)",
        summary:
          "IV calcium is a recommended first-line therapy for symptomatic CCB poisoning (alongside high-dose insulin and norepinephrine/epinephrine) and is recommended in CCB-related cardiac arrest. Level of evidence very low (grade 1D). The dose text describes a commonly used regimen, not a graded recommendation.",
      },
      {
        use: "hydrofluoric acid / hydrogen fluoride exposure (dermal, systemic hypocalcemia, inhalation)",
        source: "ATSDR Medical Management Guidelines for Hydrogen Fluoride (HF)",
        citation:
          "Agency for Toxic Substances and Disease Registry. Medical Management Guidelines for Hydrogen Fluoride (HF). Atlanta, GA: ATSDR (archived page).",
        doi: null,
        url: "https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=1142&toxid=250",
        section:
          "Emergency Department Management > Critical Care Area > Skin Contact; Systemic Toxicity; Inhalation Exposure",
        doseText:
          "Treat the burned area with calcium gluconate gel (2.5 grams in 100 mL water-soluble lubricant, such as K-Y Jelly) ... Treat hypocalcemia using intravenous 10% calcium gluconate infusions with doses of 0.1 to 0.2 mL/kg up to 10 mL.",
        summary:
          "ATSDR advises topical 2.5% calcium gluconate gel for HF skin burns, IV 10% calcium gluconate for systemic hypocalcemia, and nebulized 2.5% calcium gluconate (with oxygen) for severe respiratory distress after inhalation (efficacy not demonstrated).",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "leucovorin",
    name: "Leucovorin calcium injection",
    brandExamples: [],
    status: "label",
    poisonings: ["methotrexate", "folic acid antagonist overdose"],
    agents: ["methotrexate"],
    label: {
      title: "LEUCOVORIN CALCIUM INJECTION [FRESENIUS KABI USA, LLC]",
      setId: "4b72d1fd-f389-45d9-b43b-510b45c92263",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b72d1fd-f389-45d9-b43b-510b45c92263",
      labelDate: "SPL effective 2024-10-14 (DailyMed published Oct 21, 2024, version 7)",
      indicationSection: "INDICATIONS & USAGE (non-PLR label; unnumbered)",
      indicationSummary:
        "Indicated as rescue after high-dose methotrexate in osteosarcoma, and to diminish toxicity and counteract the effects of impaired methotrexate elimination and of inadvertent overdosage of folic acid antagonists.",
      dosingSection:
        "DOSAGE & ADMINISTRATION - Impaired Methotrexate Elimination or Inadvertent Overdosage",
      dosingQuote:
        "Leucovorin rescue should begin as soon as possible after an inadvertent overdosage and within 24 hours of methotrexate administration when there is a delayed excretion (see WARNINGS ). Leucovorin 10 mg/m² should be administered IM, IV, or PO every 6 hours until the serum methotrexate level is less than 10⁻⁸ M. ... If the 24 hour serum creatinine has increased 50% over baseline or if the 24 hour methotrexate level is greater than 5 x 10⁻⁶ M or the 48 hour level is greater than 9 x 10⁻⁷ M, the dose of leucovorin should be increased to 100 mg/m² IV every 3 hours until the methotrexate level is less than 10⁻⁸ M.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Improper therapy for pernicious anemia and other vitamin B12-deficiency megaloblastic anemias (hematologic remission can mask progressing neurologic damage).",
      keyCautions: [
        "Give IV leucovorin as promptly as possible after antifolate overdose; effectiveness falls as the delay increases (Warnings)",
        "Never give intrathecally; leucovorin may be harmful or fatal if given intrathecally, including after intrathecal methotrexate overdose (Warnings)",
        "Because of calcium content, do not inject more than 160 mg/minute IV (Warnings)",
        "Does not prevent non-hematologic methotrexate toxicity such as nephrotoxicity from drug precipitation; continue hydration and urinary alkalinization (Precautions)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "protamine",
    name: "Protamine sulfate injection",
    brandExamples: [],
    status: "label",
    poisonings: ["heparin"],
    agents: ["heparin"],
    label: {
      title: "PROTAMINE SULFATE INJECTION, SOLUTION [FRESENIUS KABI USA, LLC]",
      setId: "c76876da-b9a8-45d0-9278-7df3288d3a06",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c76876da-b9a8-45d0-9278-7df3288d3a06",
      labelDate: "SPL effective 2025-04-29 (DailyMed published May 15, 2025, version 1)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label; unnumbered)",
      indicationSummary: "Indicated for the treatment of heparin overdosage.",
      dosingSection: "DOSAGE AND ADMINISTRATION",
      dosingQuote:
        "Each mg of protamine sulfate, calculated on the dried basis, neutralizes not less than 100 USP Heparin Units. Protamine sulfate injection should be given by very slow intravenous injection over a 10-minute period in doses not to exceed 50 mg (see WARNINGS ). ... if the protamine sulfate is administered 30 minutes after the heparin, one-half the usual dose may be sufficient. The dosage of protamine sulfate should be guided by blood coagulation studies (see WARNINGS ).",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary: "Previous intolerance to protamine.",
      keyCautions: [
        "Boxed warning: severe hypotension, cardiovascular collapse, noncardiogenic pulmonary edema, catastrophic pulmonary vasoconstriction and pulmonary hypertension; have vasopressors and resuscitation equipment ready (Boxed Warning)",
        "Higher risk with high dose/overdose, rapid administration, repeat doses, prior protamine or protamine-containing insulin (NPH), fish allergy, vasectomy, severe LV dysfunction (Boxed Warning)",
        "Do not give for bleeding without prior heparin use (Boxed Warning)",
        "Rebound hyperheparinemia/bleeding may occur 30 minutes to 18 hours after cardiac surgery despite full neutralization; monitor and re-dose by coagulation studies (Warnings)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "idarucizumab",
    name: "Idarucizumab",
    brandExamples: ["Praxbind"],
    status: "label",
    poisonings: ["dabigatran"],
    agents: ["dabigatran"],
    label: {
      title: "PRAXBIND (IDARUCIZUMAB) INJECTION [BOEHRINGER INGELHEIM PHARMACEUTICALS, INC.]",
      setId: "c7400f8a-dcf4-a6df-6d07-983081b1bf34",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c7400f8a-dcf4-a6df-6d07-983081b1bf34",
      labelDate: "SPL effective 2024-01-23 (DailyMed published Feb 08, 2024, version 8)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Reverses the anticoagulant effect of dabigatran (Pradaxa) when needed for emergency surgery/urgent procedures or for life-threatening or uncontrolled bleeding.",
      dosingSection: "2.1 Recommended Dose",
      dosingQuote:
        "The recommended dose of PRAXBIND is 5 g, provided as two separate vials each containing 2.5 g/50 mL idarucizumab ... For intravenous use only. There is limited data to support administration of an additional 5 g of PRAXBIND [see Warnings and Precautions (5.2) ].",
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "None.",
      keyCautions: [
        "Reversal exposes patients to the thrombotic risk of their underlying disease; resume anticoagulation as soon as medically appropriate (5.1)",
        "Coagulation parameters may rise again 12-24 hours after dosing; an additional 5 g may be considered if bleeding recurs or a second urgent procedure is needed (5.2)",
        "Hypersensitivity reactions possible; discontinue and evaluate (5.3)",
        "Contains sorbitol; risk of serious reactions in hereditary fructose intolerance (5.4)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "andexanet-alfa",
    name: "Andexanet alfa (coagulation factor Xa (recombinant), inactivated-zhzo)",
    brandExamples: ["Andexxa"],
    status: "label",
    poisonings: ["apixaban", "rivaroxaban", "factor Xa inhibitor"],
    agents: ["factor-xa-inhibitor"],
    market: {
      status: "withdrawn",
      note: "No longer marketed in the US. FDA safety communication (12/18/2025): FDA considers the risks to outweigh the benefits; US commercial sales ended December 22, 2025. Dose not shown. Consult pharmacy and your poison center for current factor Xa inhibitor reversal options.",
      url: "https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication",
    },
    label: {
      title:
        "ANDEXXA (ANDEXANET ALFA) INJECTION, POWDER, LYOPHILIZED, FOR SOLUTION [ASTRAZENECA PHARMACEUTICALS LP]",
      setId: "2d9d90a6-63e6-46ef-96ff-dd6519ae7b6c",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d9d90a6-63e6-46ef-96ff-dd6519ae7b6c",
      labelDate: "SPL effective 2025-05-23 (DailyMed published Apr 28, 2026, version 7)",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "Was indicated (accelerated approval) to reverse rivaroxaban or apixaban anticoagulation in life-threatening or uncontrolled bleeding; improvement in hemostasis was never established. US commercial sales ended December 22, 2025 (see notes).",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary: "None.",
      keyCautions: [
        "Boxed warning: thromboembolic and ischemic events (including MI and stroke), cardiac arrest and sudden death; monitor and restart anticoagulation when appropriate (Boxed Warning, 5.1)",
        "Unresponsiveness to unfractionated heparin after Andexxa; do not use before heparinization, use an alternative anticoagulant (5.2)",
        "Re-elevation or incomplete reversal of anti-FXa activity can occur (5.3)",
        "Not indicated for bleeding from FXa inhibitors other than apixaban or rivaroxaban (1, Limitations of Use)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "phytonadione",
    name: "Phytonadione injectable emulsion (vitamin K1)",
    brandExamples: [],
    status: "label",
    poisonings: [
      "warfarin",
      "coumarin anticoagulant",
      "indanedione / long-acting anticoagulant rodenticide",
    ],
    agents: ["warfarin"],
    label: {
      title: "PHYTONADIONE INJECTION, EMULSION [FRESENIUS KABI USA, LLC]",
      setId: "02a39690-38e6-42e9-9897-391c2df9e07e",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02a39690-38e6-42e9-9897-391c2df9e07e",
      labelDate: "SPL effective 2025-04-17 (DailyMed published May 12, 2025, version 1)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label; unnumbered)",
      indicationSummary:
        "Indicated for anticoagulant-induced prothrombin deficiency caused by coumarin or indanedione derivatives, among other vitamin K deficiency coagulation disorders.",
      dosingSection:
        "DOSAGE AND ADMINISTRATION - Anticoagulant-Induced Prothrombin Deficiency in Adults",
      dosingQuote:
        "To correct excessively prolonged prothrombin time caused by oral anticoagulant therapy—2.5 to 10 mg or up to 25 mg initially is recommended. In rare instances 50 mg may be required. Frequency and amount of subsequent doses should be determined by prothrombin time response or clinical condition (See WARNINGS ). If in 6 to 8 hours after parenteral administration the prothrombin time has not been shortened satisfactorily, the dose should be repeated.",
      contraindicationsSection: "CONTRAINDICATION",
      contraindicationsSummary: "Hypersensitivity to any component.",
      keyCautions: [
        "Boxed warning: severe hypersensitivity/anaphylaxis-like reactions, including fatalities, during or right after IV (and also IM) injection, even with dilution and slow infusion; restrict IV/IM to cases where subcutaneous is not feasible (Boxed Warning)",
        "If IV is unavoidable, inject very slowly, not exceeding 1 mg per minute (Dosage and Administration)",
        "No immediate effect: measurable PT improvement takes at least 1-2 hours; blood products may be needed for severe bleeding; does not reverse heparin (Warnings)",
        "Overzealous dosing can restore thrombotic risk and cause temporary resistance to warfarin-type anticoagulants (Warnings, Precautions)",
      ],
    },
    offLabel: [],
    verifiedOn: "2026-12-05",
  },
  {
    id: "pyridoxine",
    name: "Pyridoxine hydrochloride injection (vitamin B6)",
    brandExamples: [],
    status: "mixed",
    poisonings: ["isoniazid", "Gyromitra mushroom / monomethylhydrazine", "hydrazine"],
    agents: ["isoniazid"],
    label: {
      title: "PYRIDOXINE HYDROCHLORIDE INJECTION, SOLUTION [FRESENIUS KABI USA, LLC]",
      setId: "a56d11c0-b033-4201-85ff-fc710506481a",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a56d11c0-b033-4201-85ff-fc710506481a",
      labelDate: "SPL effective 2024-10-15 (DailyMed published Oct 21, 2024, version 5)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label; unnumbered)",
      indicationSummary:
        "Indicated for pyridoxine deficiency, including drug-induced deficiency such as from isoniazid. Acute INH poisoning is not named in the indications, but the Dosage and Administration section gives an INH poisoning dose.",
      dosingSection: "DOSAGE AND ADMINISTRATION",
      dosingQuote:
        "In deficiencies due to INH, the dosage is 100 mg daily for 3 weeks followed by a 30 mg maintenance dose daily. In poisoning caused by ingestion of more than 10 g of INH, an equal amount of pyridoxine should be given — 4 g intravenously followed by 1 g intramuscularly every 30 minutes.",
      dosingContext:
        "The label's indications name isoniazid-induced deficiency; its dosing section also gives this isoniazid poisoning regimen.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary: "History of sensitivity to pyridoxine or any ingredient.",
      keyCautions: [
        "Contains aluminum; toxic accumulation possible with prolonged use in renal impairment and premature neonates (Warnings)",
        "Antagonizes levodopa given alone (not carbidopa/levodopa) (Precautions)",
        "Safety and effectiveness in children not established (Precautions)",
      ],
    },
    offLabel: [
      {
        use: "isoniazid overdose; Gyromitra (monomethylhydrazine) and hydrazine poisoning; ethylene glycol adjunct",
        source: "Pyridoxine in clinical toxicology: a review",
        citation:
          "Lheureux P, Penaloza A, Gris M. Pyridoxine in clinical toxicology: a review. Eur J Emerg Med. 2005;12(2):78-85.",
        doi: "10.1097/00063110-200504000-00007",
        url: "https://pubmed.ncbi.nlm.nih.gov/15756083/",
        section: "Abstract",
        doseText: null,
        summary:
          "Review describing pyridoxine as an antidote for isoniazid overdose, Gyromitra/monomethylhydrazine poisoning and hydrazine exposure, and as a cofactor in ethylene glycol poisoning; other suggested uses lack supporting data.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "dantrolene",
    name: "Dantrolene sodium for injection (IV)",
    brandExamples: ["Dantrium Intravenous", "Ryanodex", "Revonto"],
    status: "mixed",
    poisonings: ["malignant hyperthermia", "neuroleptic malignant syndrome"],
    agents: ["dopamine-antagonist", "malignant-hyperthermia-trigger"],
    label: {
      title: "DANTRIUM (DANTROLENE SODIUM) INJECTION [PAR HEALTH USA, LLC]",
      setId: "4df35098-8702-46be-ac67-30cfdf1aa570",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4df35098-8702-46be-ac67-30cfdf1aa570",
      labelDate: "SPL effective 2026-03-10 (DailyMed published Apr 28, 2026, version 15)",
      indicationSection: "INDICATIONS AND USAGE (non-PLR label; unnumbered)",
      indicationSummary:
        "Indicated with supportive measures to manage the fulminant skeletal-muscle hypermetabolism of malignant hyperthermia crisis in all ages, and for MH prophylaxis in susceptible patients.",
      dosingSection: "DOSAGE AND ADMINISTRATION",
      dosingQuote:
        "As soon as the malignant hyperthermia reaction is recognized, all anesthetic agents should be discontinued; the administration of 100% oxygen is recommended. Dantrium Intravenous should be administered by continuous rapid intravenous push beginning at a minimum dose of 1 mg/kg, and continuing until symptoms subside or the maximum cumulative dose of 10 mg/kg has been reached. If the physiologic and metabolic abnormalities reappear, the regimen may be repeated. ... Pediatric Dose: Experience to date indicates that the dose of Dantrium Intravenous for pediatric patients is the same as for adults.",
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary: "None.",
      keyCautions: [
        "Not a substitute for supportive care: stop triggers, oxygen, correct acidosis, cool, monitor urine output and electrolytes (Warnings)",
        "Skeletal muscle weakness, possible respiratory depression, dysphagia/choking; symptoms may persist up to 48 hours (Warnings, Precautions)",
        "High pH: prevent extravasation (tissue necrosis); each 20 mg vial contains 3 g mannitol (Precautions)",
        "Cardiovascular collapse with marked hyperkalemia reported when combined with calcium channel blockers (Precautions)",
      ],
    },
    offLabel: [
      {
        use: "neuroleptic malignant syndrome (off-label)",
        source: "Managing an effective treatment for neuroleptic malignant syndrome",
        citation:
          "Reulbach U, Dütsch C, Biermann T, et al. Managing an effective treatment for neuroleptic malignant syndrome. Crit Care. 2007;11(1):R4.",
        doi: "10.1186/cc5148",
        url: "https://pubmed.ncbi.nlm.nih.gov/17222339/",
        section: "Abstract, Conclusion",
        doseText: null,
        summary:
          "Analysis of 271 published NMS cases: dantrolene combined with other drugs was associated with slower recovery, and dantrolene monotherapy with higher overall mortality; the authors conclude it is not the evidence-based treatment of choice but may help when the trigger was neuroleptic monotherapy. NMS use is not in any FDA dantrolene label.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "high-dose-insulin",
    name: "High-dose insulin euglycemia therapy (regular human insulin)",
    brandExamples: ["Humulin R"],
    status: "off-label",
    poisonings: ["calcium-channel-blocker"],
    agents: ["calcium-channel-blocker"],
    label: {
      title: "HUMULIN R (INSULIN HUMAN) INJECTION, SOLUTION [ELI LILLY AND COMPANY]",
      setId: "b519bd83-038c-4ec5-a231-a51ec5cc291f",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b519bd83-038c-4ec5-a231-a51ec5cc291f",
      labelDate: "openFDA effective_time 20260616; DailyMed published Sep 07, 2026",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "The label covers only improving blood sugar control in adults and children with diabetes. It has no poisoning indication, so use for calcium channel blocker toxicity is off-label.",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "Do not give during hypoglycemia or to patients hypersensitive to the product or its excipients.",
      keyCautions: [
        "Hypoglycemia can be life-threatening; monitor glucose more often when the dose changes (5.3)",
        "Hypokalemia can be life-threatening; monitor potassium in at-risk patients and treat it (5.6)",
        "Severe generalized allergy, including anaphylaxis, can occur (5.5)",
        "IV use only under medical supervision, at 0.1 to 1 unit/mL in 0.9% sodium chloride infusion systems (2.2)",
      ],
    },
    offLabel: [
      {
        use: "calcium channel blocker poisoning (adults)",
        source:
          "Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults",
        citation:
          "St-Onge M, Anseeuw K, Cantrell FL, Gilchrist IC, Hantson P, Bailey B, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315.",
        doi: "10.1097/CCM.0000000000002087",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5312725/",
        section:
          "Results: First-Line Therapy for Symptomatic Patients (high-dose insulin 1D with myocardial dysfunction; 2D as monotherapy); Therapy for Patients Refractory to First-Line Treatments (incremental HDI up to 10 U/kg/hr, 2D); Refractory Shock or Periarrest (incremental HDI, 1D)",
        doseText:
          "The proposed dose regimen of high-dose insulin (regular insulin) includes a bolus of 1 U/kg followed by an infusion of 1 U/kg/hr with maintenance of euglycemia with a dextrose infusion as needed and close monitoring of serum potassium. ... titration of high-dose insulin to response up to 10 U/kg/hr is supported only by case series",
        summary:
          "The workgroup lists high-dose insulin as a first-line therapy alongside IV calcium and norepinephrine/epinephrine. It is recommended (1D) when myocardial dysfunction is present, and incremental doses up to 10 U/kg/hr are suggested for refractory cases (2D) and recommended for refractory shock or periarrest (1D). Dextrose is given to keep glucose normal, and potassium is monitored closely. Evidence for every intervention was rated very low.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "lipid-emulsion",
    name: "Intravenous lipid emulsion (20% soybean oil emulsion)",
    brandExamples: ["Intralipid"],
    status: "off-label",
    poisonings: ["local-anesthetic", "calcium-channel-blocker", "lipophilic-cardiotoxic-drug"],
    agents: ["local-anesthetic", "calcium-channel-blocker"],
    label: {
      title: "INTRALIPID (I.V. FAT EMULSION) EMULSION [FRESENIUS KABI USA, LLC]",
      setId: "61e025f1-a38e-4af2-9e18-13ea12977cf5",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=61e025f1-a38e-4af2-9e18-13ea12977cf5",
      labelDate: "openFDA effective_time 20251119; DailyMed published Nov 27, 2025",
      indicationSection: "1 INDICATIONS AND USAGE",
      indicationSummary:
        "The label covers only parenteral nutrition, as a source of calories and essential fatty acids, and prevention of essential fatty acid deficiency. It has no poisoning indication, so toxicologic use is off-label.",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "4 CONTRAINDICATIONS",
      contraindicationsSummary:
        "Contraindicated with known hypersensitivity to egg, soybean, peanut or any ingredient, and with severe lipid-metabolism disorders involving triglycerides above 1,000 mg/dL.",
      keyCautions: [
        "Rapid infusion in neonates and infants has caused acute respiratory distress, metabolic acidosis and death (5.1)",
        "Hypersensitivity reactions: stop the infusion if they occur (5.3)",
        "Risk of infection, fat overload syndrome, refeeding syndrome and hypertriglyceridemia: monitor clinically and with labs (5.4-5.7)",
      ],
    },
    offLabel: [
      {
        use: "poisoning by lipid-soluble drugs (local anesthetics and non-local-anesthetic toxins)",
        source:
          "Evidence-based recommendations on the use of intravenous lipid emulsion therapy in poisoning (lipid emulsion workgroup)",
        citation:
          "Gosselin S, Hoegberg LC, Hoffman RS, Graudins A, Stork CM, Thomas SH, et al. Evidence-based recommendations on the use of intravenous lipid emulsion therapy in poisoning. Clin Toxicol (Phila). 2016;54(10):899-923.",
        doi: "10.1080/15563650.2016.1214275",
        url: "https://pubmed.ncbi.nlm.nih.gov/27608281/",
        section: "Abstract, Results",
        doseText: null,
        summary:
          "For cardiac arrest, ILE is recommended for bupivacaine toxicity, and the panel is neutral for all other toxins. For life-threatening toxicity, the panel suggests not using ILE first-line for amitriptyline, non-lipid-soluble beta blockers, bupropion, calcium channel blockers, cocaine, diphenhydramine, lamotrigine or malathion. When other therapies fail, it recommends ILE for bupivacaine and suggests it for other local anesthetics, amitriptyline and bupropion. Intralipid 20% is suggested for local anesthetic toxicity. The panel stays neutral on dose and infusion duration because data are insufficient for non-local anesthetics. All evidence was very low quality.",
      },
      {
        use: "serious hemodynamic instability or seizures from a highly lipid-soluble xenobiotic that does not respond to standard resuscitation",
        source: "ACMT Position Statement: Guidance for the Use of Intravenous Lipid Emulsion",
        citation:
          "American College of Medical Toxicology. ACMT Position Statement: Guidance for the Use of Intravenous Lipid Emulsion. J Med Toxicol. 2017;13(1):124-125. (Epub 2016 Apr 27; erratum J Med Toxicol. 2016;12(4):416.)",
        doi: "10.1007/s13181-016-0550-z",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5330953/",
        section: "Position statement body (dosing paragraph)",
        doseText:
          "There are no validated, evidence-based dosing regimens. The American Heart Association described a 1.5 mL/kg bolus followed by a 0.25 mL/kg/min infusion, continued for 30-60 minutes to a maximum infusion of 10 mL/kg",
        summary:
          "ACMT says using ILE is neither required nor forbidden by the standard of care. It is a reasonable option for serious instability from a highly lipid-soluble xenobiotic when standard measures such as fluids, inotropes and vasopressors fail, ideally with input from a medical toxicologist. ACMT cites the AHA bolus and infusion regimen and the lipidrescue.org variations but stresses that no validated dosing exists. It lists lab interference, pancreatitis, ARDS and reduced effectiveness of other antidotes as reported adverse effects.",
      },
      {
        use: "calcium channel blocker poisoning refractory to first-line treatment, refractory shock or periarrest, or cardiac arrest",
        source:
          "Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults",
        citation:
          "St-Onge M, Anseeuw K, Cantrell FL, Gilchrist IC, Hantson P, Bailey B, et al. Experts Consensus Recommendations for the Management of Calcium Channel Blocker Poisoning in Adults. Crit Care Med. 2017;45(3):e306-e315.",
        doi: "10.1097/CCM.0000000000002087",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5312725/",
        section:
          "Therapy for Patients Refractory to First-Line Treatments (ILE 2D); Refractory Shock or Periarrest (ILE 1D); Cardiac Arrest (ILE 1D)",
        doseText:
          "The workgroup felt that there were insufficient data to recommend a specific dose regimen of lipid-emulsion therapy. The dose most commonly used is 1.5 mL/kg of 20% lipid emulsion administered as a bolus, repeated up to twice as needed until clinical stability is achieved, and followed by an infusion of 0.25 mL/kg/min for 30-60 minutes",
        summary:
          "For calcium channel blocker poisoning that is refractory to first-line therapy, ILE is suggested (2D). It is recommended for refractory shock or periarrest and for cardiac arrest (1D). The workgroup did not endorse a dose and only describes the regimen most commonly used. The same paragraph notes an FDA maximum total dose of 12.5 mL/kg per 24 hours.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
  {
    id: "cyproheptadine",
    name: "Cyproheptadine hydrochloride",
    brandExamples: [],
    status: "off-label",
    poisonings: ["serotonin-syndrome"],
    agents: ["serotonergic"],
    label: {
      title: "CYPROHEPTADINE HYDROCHLORIDE TABLET [PD-RX PHARMACEUTICALS, INC.]",
      setId: "03e69414-8a25-4ed8-b7ac-16445b879b1f",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03e69414-8a25-4ed8-b7ac-16445b879b1f",
      labelDate: "openFDA effective_time 20260216; DailyMed published Feb 18, 2026",
      indicationSection: "INDICATIONS AND USAGE",
      indicationSummary:
        "The label covers only allergic conditions (rhinitis, allergic conjunctivitis, urticaria and angioedema, cold urticaria, dermatographism) and use as an adjunct in anaphylaxis. It has no serotonin syndrome indication, so that use is off-label.",
      dosingSection: null,
      dosingQuote: null,
      contraindicationsSection: "CONTRAINDICATIONS",
      contraindicationsSummary:
        "Contraindicated in newborn or premature infants, in nursing mothers, with hypersensitivity to cyproheptadine or similar drugs, with MAOI therapy, and with angle-closure glaucoma, stenosing peptic ulcer, symptomatic prostatic hypertrophy, bladder-neck or pyloroduodenal obstruction, and in elderly or debilitated patients.",
      keyCautions: [
        "Antihistamine overdose in infants and young children can cause hallucinations, CNS depression, convulsions, respiratory and cardiac arrest, and death (WARNINGS)",
        "Additive effects with alcohol and other CNS depressants (WARNINGS)",
        "Dizziness, sedation and hypotension are more likely in elderly patients (WARNINGS)",
        "Label adult allergy dosing: total daily dose not to exceed 0.5 mg/kg/day; usual range 4-20 mg/day, occasionally up to 32 mg/day (DOSAGE AND ADMINISTRATION)",
      ],
    },
    offLabel: [
      {
        use: "serotonin syndrome (serotonin toxicity)",
        source: "The serotonin syndrome (NEJM review)",
        citation:
          "Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med. 2005;352(11):1112-1120.",
        doi: "10.1056/NEJMra041867",
        url: "https://pubmed.ncbi.nlm.nih.gov/15784664/",
        section: "Management (full text not accessible)",
        doseText: null,
        summary:
          "Only the bibliographic record was verified: a review article with no abstract in PubMed, plus errata in 2007 and 2009. The NEJM full text returned HTTP 403, so its cyproheptadine recommendation and dose could not be verified.",
      },
      {
        use: "moderate-to-severe serotonin syndrome",
        source: "Linezolid and serotonin syndrome (narrative review)",
        citation:
          "Wali HA. Linezolid and serotonin syndrome. J Int Med Res. 2025;53(2):3000605251315355.",
        doi: "10.1177/03000605251315355",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12059600/",
        section:
          "Management of serotonin syndrome - Pharmacological options: Cyproheptadine and chlorpromazine",
        doseText:
          "The initial dose is usually 12 mg, followed by 2 mg every 2 hours if symptoms persist, up to a maximum of 32 mg over 24 hours.",
        summary:
          "This open-access review describes cyproheptadine as an H1 antihistamine with antiserotonergic properties that is commonly used for moderate-to-severe serotonin syndrome. It gives the 12 mg load, then 2 mg every 2 hours, up to 32 mg per 24 hours. A 2026 case report and review (Front Pharmacol, doi 10.3389/fphar.2026.1825964, PMC13260176) gives the same regimen.",
      },
    ],
    verifiedOn: "2026-12-05",
  },
];
