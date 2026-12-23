// Deterministic eligibility matcher. The model never decides eligibility; rules only.
import data from "@/data/fellowships.json";

type F = (typeof data.fellowships)[number];
export interface Match { f: F; score: number; why: string[]; blocked: string[] }

const STAGE_WORDS: Record<string, RegExp> = {
  class12: /class\s*12|12th|intermediate|pu /i,
  bsc: /\bbsc\b|\bbs\b|bsms|bs-ms|integrated|ms ?\(res\)|b ?tech ?final/i,
  msc: /\bmsc\b|\bm ?sc\b|masters|ma\b/i,
  phd: /\bphd\b|doctoral|doctorate|jrf/i,
  postdoc: /postdoc|post-doc|faculty|scientist/i,
};

export function match(profile: { stage: string; subject?: string; rankTop1Percent?: boolean; netQualified?: boolean }): Match[] {
  const stage = String(profile.stage ?? "");
  const subject = String(profile.subject ?? "");
  const out: Match[] = [];
  for (const f of data.fellowships) {
    if (f.verify_status === "discontinued") continue;
    const why: string[] = []; const blocked: string[] = []; let score = 0;
    // stage fit
    if (STAGE_WORDS.class12.test(stage) && /class 12|top 1%/i.test(f.who)) { score += 1; why.push("You are at the Class 12 stage this scheme asks for"); }
    if (STAGE_WORDS.bsc.test(stage) && /bsc|bs\b|integrated|bsms|undergrad/i.test(f.who)) { score += 1; why.push("BSc/BS/BS-MS stage matches"); }
    if (STAGE_WORDS.msc.test(stage) && /postgraduat|msc|masters|pg\b/i.test(f.who)) { score += 1; why.push("Masters stage matches"); }
    if (STAGE_WORDS.phd.test(stage) && /\bphd\b|doctoral|jrf|doctorate/i.test(f.who)) { score += 1; why.push("PhD stage matches"); }
    if (STAGE_WORDS.postdoc.test(stage) && /postdoc|faculty|scientist|phd holders/i.test(f.who)) { score += 1; why.push("Postdoc/faculty stage matches"); }
    // subject fit
    if (subject && /math/i.test(subject) && /math/i.test(f.who + " " + f.name)) { score += 0.5; why.push("Mathematics fit"); }
    if (subject && /bio|life|botany|zoo|micro/i.test(subject) && /bio|life sci|botan|zoo|micro|icmr|dbt/i.test(f.who + " " + f.name)) { score += 0.5; why.push("Life sciences fit"); }
    if (subject && /social|history|pol|econ|socio/i.test(subject) && /social|education|icssr/i.test(f.who + " " + f.name)) { score += 0.5; why.push("Social sciences fit"); }
    // flags
    if (profile.rankTop1Percent && /top 1%/i.test(f.who)) { score += 0.5; why.push("Top-1% board rank applies"); }
    if (profile.netQualified && /net qualified/i.test(f.who)) { score += 0.5; why.push("NET/JRF qualified applies"); }
    if (f.id.includes("manf-note")) { blocked.push("Discontinued scheme, shown only as a warning"); }
    if (score <= 0.5 && blocked.length === 0) continue; // keep weak-but-real hits only above the bar
    if (score > 0 || blocked.length) out.push({ f, score, why, blocked });
  }
  return out.sort((a, b) => b.score - a.score);
}
