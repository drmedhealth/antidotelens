import type { Citation } from "./schema";

/**
 * Every source the toxidrome rules and calculators cite. Each entry was fetched and checked on
 * `verifiedOn`. Published criteria are summarised in our own words; nothing here reproduces a
 * copyrighted figure or table. Antidote label citations live on the antidote cards themselves.
 */
const V = "2026-12-05";

export const SOURCES = {
  chemmSympathomimetic: {
    id: "chemmSympathomimetic",
    source: "CHEMM Toxidrome Card: Stress-response / Sympathomimetic (Rev3)",
    section: "Immediate Symptoms; Ongoing Symptoms",
    url: "https://web.archive.org/web/20241218181653id_/https://chemm.hhs.gov/StressResponseRev3.pdf",
    publisher: "US HHS / ASPR, Chemical Hazards Emergency Medical Management (archived copy)",
    verifiedOn: V,
  },
  chemmAnticholinergic: {
    id: "chemmAnticholinergic",
    source: "CHEMM Toxidrome Card: Anticholinergic (Rev3)",
    section: "Immediate Symptoms; Ongoing Symptoms",
    url: "https://web.archive.org/web/20241218181643id_/https://chemm.hhs.gov/ANTIcholinergicRev3.pdf",
    publisher: "US HHS / ASPR, Chemical Hazards Emergency Medical Management (archived copy)",
    verifiedOn: V,
  },
  chemmCholinergic: {
    id: "chemmCholinergic",
    source: "CHEMM Toxidrome Card: Cholinergic (Rev3)",
    section: "Immediate Symptoms; Ongoing Symptoms",
    url: "https://web.archive.org/web/20241218181646id_/https://chemm.hhs.gov/CholinergicRev3.pdf",
    publisher: "US HHS / ASPR, Chemical Hazards Emergency Medical Management (archived copy)",
    verifiedOn: V,
  },
  chemmOpioid: {
    id: "chemmOpioid",
    source: "CHEMM Toxidrome Card: Opioid (Rev3)",
    section: "Immediate Symptoms; Ongoing Symptoms",
    url: "https://web.archive.org/web/20241218181651id_/https://chemm.hhs.gov/OpioidRev3.pdf",
    publisher: "US HHS / ASPR, Chemical Hazards Emergency Medical Management (archived copy)",
    verifiedOn: V,
  },
  chemmSedative: {
    id: "chemmSedative",
    source: "CHEMM Toxidrome Card: Solvents, Anesthetics, Sedatives (SAS) (Rev3)",
    section: "Immediate Symptoms; Ongoing Symptoms; Examples (benzodiazepines, barbiturates)",
    url: "https://web.archive.org/web/20241218181642id_/https://chemm.hhs.gov/SolventsAnestheticsSedativesSASRev3.pdf",
    publisher: "US HHS / ASPR, Chemical Hazards Emergency Medical Management (archived copy)",
    verifiedOn: V,
  },
  cdcToxidromes: {
    id: "cdcToxidromes",
    source: "CDC/NCEH. Toxidromes chart",
    section: "Table 1. Classic Toxidromes",
    url: "https://www.cdc.gov/nceh/hsb/elearning/toi/Mod6/Toxidromes_Chart-508.pdf",
    publisher: "Centers for Disease Control and Prevention",
    verifiedOn: V,
  },
  hunter: {
    id: "hunter",
    source:
      "Dunkley EJ, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003;96(9):635-642.",
    section: "Abstract (Results): decision rules; sensitivity 84%, specificity 97%",
    url: "https://pubmed.ncbi.nlm.nih.gov/12925718/",
    doi: "10.1093/qjmed/hcg109",
    publisher: "QJM (Oxford University Press); abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  hunterRestated: {
    id: "hunterRestated",
    source: "Wali HA. Linezolid and serotonin syndrome. J Int Med Res. 2025;53(2).",
    section: "Diagnostic criteria of serotonin syndrome (restates the five Hunter rules)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12059600/",
    doi: "10.1177/03000605251315355",
    publisher: "J Int Med Res (open access, PubMed Central)",
    verifiedOn: V,
  },
  gurrera: {
    id: "gurrera",
    source:
      "Gurrera RJ, Caroff SN, Cohen A, et al. An international consensus study of neuroleptic malignant syndrome diagnostic criteria using the Delphi method. J Clin Psychiatry. 2011;72(9):1222-1228.",
    section: "Abstract (Results): consensus criteria and critical values",
    url: "https://pubmed.ncbi.nlm.nih.gov/21733489/",
    doi: "10.4088/JCP.10m06438",
    publisher: "J Clin Psychiatry; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  boehnert: {
    id: "boehnert",
    source:
      "Boehnert MT, Lovejoy FH Jr. Value of the QRS duration versus the serum drug level in predicting seizures and ventricular arrhythmias after an acute overdose of tricyclic antidepressants. N Engl J Med. 1985;313(8):474-479.",
    section: "Abstract: no seizures or ventricular arrhythmias with limb-lead QRS < 0.10 s",
    url: "https://pubmed.ncbi.nlm.nih.gov/4022081/",
    doi: "10.1056/NEJM198508223130804",
    publisher: "NEJM; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  liebelt: {
    id: "liebelt",
    source:
      "Liebelt EL, Francis PD, Woolf AD. ECG lead aVR versus QRS interval in predicting seizures and arrhythmias in acute tricyclic antidepressant toxicity. Ann Emerg Med. 1995;26(2):195-201.",
    section: "Abstract: R wave in aVR of 3 mm or more",
    url: "https://pubmed.ncbi.nlm.nih.gov/7618783/",
    doi: "10.1016/s0196-0644(95)70151-6",
    publisher: "Ann Emerg Med; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  sidlak: {
    id: "sidlak",
    source:
      "Sidlak AM, Spadaro A, Koyfman A, et al. Acute Salicylate Toxicity: A Narrative Review for Emergency Clinicians. Cureus. 2025;17(9):e91505.",
    section: "Clinical presentation (features; tinnitus near 30 mg/dL; therapeutic 15-30 mg/dL)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12491073/",
    doi: "10.7759/cureus.91505",
    publisher: "Cureus (open access, PubMed Central)",
    verifiedOn: V,
  },
  extrip: {
    id: "extrip",
    source:
      "Juurlink DN, Gosselin S, Kielstein JT, et al. Extracorporeal Treatment for Salicylate Poisoning: Systematic Review and Recommendations From the EXTRIP Workgroup. Ann Emerg Med. 2015;66(2):165-181.",
    section: "Abstract (Results): concentration thresholds in mg/dL and mmol/L",
    url: "https://pubmed.ncbi.nlm.nih.gov/25986310/",
    doi: "10.1016/j.annemergmed.2015.03.031",
    publisher: "Ann Emerg Med; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  atsdrEthyleneGlycol: {
    id: "atsdrEthyleneGlycol",
    source: "ATSDR Medical Management Guidelines for Ethylene Glycol",
    section: "Health Effects: Acute Exposure (stages 1-3); Metabolic (osmolar gap)",
    url: "https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=82&toxid=21",
    publisher: "Agency for Toxic Substances and Disease Registry (archived, last reviewed 2014)",
    verifiedOn: V,
  },
  krautToxicAlcohol: {
    id: "krautToxicAlcohol",
    source:
      "Kraut JA, Kurtz I. Toxic alcohol ingestions: clinical features, diagnosis, and management. Clin J Am Soc Nephrol. 2008;3(1):208-225.",
    section: "Abstract: anion gap acidosis and osmolal gap; gaps may be absent depending on timing",
    url: "https://pubmed.ncbi.nlm.nih.gov/18045860/",
    doi: "10.2215/CJN.03220807",
    publisher: "CJASN; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  fomepizoleLabel: {
    id: "fomepizoleLabel",
    source: "FOMEPIZOLE INJECTION, SOLUTION [ZYDUS PHARMACEUTICALS USA INC.] (FDA label)",
    section:
      "DOSAGE AND ADMINISTRATION: start on suspicion (history, anion gap acidosis, osmolar gap, visual disturbance, urinary oxalate crystals)",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=256910fe-91f2-48f6-b0b4-55edc52dacd4",
    publisher: "US FDA label via DailyMed (NLM)",
    verifiedOn: V,
  },
  atsdrMethemoglobin: {
    id: "atsdrMethemoglobin",
    source:
      "ATSDR Case Studies in Environmental Medicine: Nitrate/Nitrite Toxicity, Clinical Assessment",
    section: "Table 3. Signs and Symptoms of Methemoglobinemia; Physical Examination",
    url: "https://archive.cdc.gov/www_atsdr_cdc_gov/csem/nitrate-nitrite/clinical_assessment.html",
    publisher: "Agency for Toxic Substances and Disease Registry (last reviewed 2023)",
    verifiedOn: V,
  },
  atsdrCyanide: {
    id: "atsdrCyanide",
    source: "ATSDR Medical Management Guidelines for Hydrogen Cyanide (HCN)",
    section: "Health Effects; Patient Management (rapid CNS effects, lactic acidosis, hypotension)",
    url: "https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=1141&toxid=249",
    publisher: "Agency for Toxic Substances and Disease Registry (archived, last reviewed 2014)",
    verifiedOn: V,
  },
  baudLactate: {
    id: "baudLactate",
    source:
      "Baud FJ, Borron SW, Megarbane B, et al. Value of lactic acidosis in the assessment of the severity of acute cyanide poisoning. Crit Care Med. 2002;30(9):2044-2050.",
    section: "Abstract: plasma lactate of 8 mmol/L or more",
    url: "https://pubmed.ncbi.nlm.nih.gov/12352039/",
    doi: "10.1097/00003246-200209000-00015",
    publisher: "Crit Care Med; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  cdcCarbonMonoxide: {
    id: "cdcCarbonMonoxide",
    source:
      "CDC. Clinical Guidance for Carbon Monoxide Poisoning Following Disasters and Severe Weather",
    section: "Clinical presentation; Diagnosis (COHb thresholds; pulse oximetry); Treatment",
    url: "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html",
    publisher: "Centers for Disease Control and Prevention",
    verifiedOn: V,
  },
  krautAnionGap: {
    id: "krautAnionGap",
    source:
      "Kraut JA, Madias NE. Serum anion gap: its uses and limitations in clinical medicine. Clin J Am Soc Nephrol. 2007;2(1):162-174.",
    section: "Abstract: AG = Na - (Cl + HCO3); normal range varies by method",
    url: "https://pubmed.ncbi.nlm.nih.gov/17699401/",
    doi: "10.2215/CJN.03020906",
    publisher: "CJASN; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  purssell: {
    id: "purssell",
    source:
      "Purssell RA, Pudek M, Brubacher J, Abu-Laban RB. Derivation and validation of a formula to calculate the contribution of ethanol to the osmolal gap. Ann Emerg Med. 2001;38(6):653-659.",
    section:
      "Abstract: 2 Na + urea(mg/dL)/2.8 + glucose(mg/dL)/18; ethanol(mg/dL)/3.7, or 1.25 x ethanol(mmol/L)",
    url: "https://pubmed.ncbi.nlm.nih.gov/11719745/",
    doi: "10.1067/mem.2001.119455",
    publisher: "Ann Emerg Med; abstract via PubMed (NLM)",
    verifiedOn: V,
  },
  nguyenEthanol: {
    id: "nguyenEthanol",
    source:
      "Nguyen MK, Song L, Kao L, et al. Is the Osmolal Concentration of Ethanol Greater Than Its Molar Concentration? Front Med (Lausanne). 2020;6:306.",
    section: "Introduction and Results: traditional divisor 4.6 (molecular weight 46)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6960184/",
    doi: "10.3389/fmed.2019.00306",
    publisher: "Front Med (open access, PubMed Central)",
    verifiedOn: V,
  },
  choyOsmolal: {
    id: "choyOsmolal",
    source:
      "Choy KW, Wijeratne N, Lu ZX, Doery JCG. Harmonisation of Osmolal Gap - Can We Use a Common Formula? Clin Biochem Rev. 2016;37(3):113-119.",
    section: "Historical review of formulae: 2(Na) + glucose + urea in mmol/L",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5111243/",
    publisher: "Clin Biochem Rev (open access, PubMed Central)",
    verifiedOn: V,
  },
  lyndOsmolal: {
    id: "lyndOsmolal",
    source:
      "Lynd LD, Richardson KJ, Purssell RA, et al. An evaluation of the osmole gap as a screening test for toxic alcohol poisoning. BMC Emerg Med. 2008;8:5.",
    section: "Abstract; Data Analysis: osmole gap threshold of 10",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2390580/",
    doi: "10.1186/1471-227X-8-5",
    publisher: "BMC Emerg Med (open access, PubMed Central)",
    verifiedOn: V,
  },
  bazett: {
    id: "bazett",
    source:
      "Bazett HC. An analysis of the time-relations of electrocardiograms. Heart. 1920;7:353-370. Reprinted: Ann Noninvasive Electrocardiol. 1997;2(2):177-194.",
    section: "QTc = QT / RR^(1/2), RR in seconds",
    url: "https://doi.org/10.1111/j.1542-474x.1997.tb00325.x",
    doi: "10.1111/j.1542-474x.1997.tb00325.x",
    publisher: "Heart (1920); reprint in Ann Noninvasive Electrocardiol",
    verifiedOn: V,
  },
  fridericia: {
    id: "fridericia",
    source:
      "Fridericia LS. The duration of systole in an electrocardiogram in normal humans and in patients with heart disease (1920, English translation). Ann Noninvasive Electrocardiol. 2003;8(4):343-351.",
    section: "Systole duration proportional to the cube root of the pulse period",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7328879/",
    doi: "10.1046/j.1542-474x.2003.08413.x",
    publisher: "Ann Noninvasive Electrocardiol (PubMed Central)",
    verifiedOn: V,
  },
  vandenberk: {
    id: "vandenberk",
    source:
      "Vandenberk B, Vandael E, Robyns T, et al. Which QT Correction Formulae to Use for QT Monitoring? J Am Heart Assoc. 2016;5(6):e003264.",
    section: "Methods, QT Correction (Bazett QT/RR^1/2; Fridericia QT/RR^1/3); Conclusions",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4937268/",
    doi: "10.1161/JAHA.116.003264",
    publisher: "J Am Heart Assoc (open access, PubMed Central)",
    verifiedOn: V,
  },
  acetadoteLabel: {
    id: "acetadoteLabel",
    source:
      "ACETADOTE (ACETYLCYSTEINE) INJECTION, SOLUTION [CUMBERLAND PHARMACEUTICALS INC.] (FDA label)",
    section:
      "2.1 Pre-Treatment Assessment; 2.2 Nomogram (Figure 1, revised Rumack-Matthew nomogram); 2.6 Repeated Supratherapeutic Ingestion",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=472f158a-5ab9-4308-8e49-1116e6ea3d39",
    publisher: "US FDA label via DailyMed (NLM)",
    verifiedOn: V,
  },
  acetylcysteineGenericLabel: {
    id: "acetylcysteineGenericLabel",
    source: "ACETYLCYSTEINE INJECTION, SOLUTION [FRESENIUS KABI USA, LLC] (FDA label)",
    section:
      '1 INDICATIONS AND USAGE: "line connecting 150 mcg/mL at 4 hours with 37.5 mcg/mL at 12 hours"',
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d990ef51-ced2-4359-b99b-092334d2dc9b",
    publisher: "US FDA label via DailyMed (NLM)",
    verifiedOn: V,
  },
  rumackMatthew: {
    id: "rumackMatthew",
    source:
      "Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics. 1975;55(6):871-876.",
    section: "Original nomogram (cited by reference only; figure not reproduced)",
    url: "https://pubmed.ncbi.nlm.nih.gov/1134886/",
    doi: "10.1542/peds.55.6.871",
    publisher: "Pediatrics; record via PubMed (NLM)",
    verifiedOn: V,
  },
  dart2023: {
    id: "dart2023",
    source:
      "Dart RC, Mullins ME, Matoushek T, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739.",
    section: "Results: revised nomogram (150 line, 300 line), acute ingestion definition, limits",
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808062",
    doi: "10.1001/jamanetworkopen.2023.27739",
    publisher: "JAMA Network Open (open access)",
    verifiedOn: V,
  },
  poisonHelp: {
    id: "poisonHelp",
    source:
      "ACETADOTE (acetylcysteine) FDA label: contact a US regional poison center at 1-800-222-1222",
    section: "2.2 Nomogram, continued therapy; 2.6",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=472f158a-5ab9-4308-8e49-1116e6ea3d39",
    publisher: "US FDA label via DailyMed (NLM); line run by HRSA Poison Help",
    verifiedOn: V,
  },
} as const satisfies Record<string, Citation>;

export type SourceId = keyof typeof SOURCES;

export function cite(id: SourceId): Citation {
  return SOURCES[id];
}
