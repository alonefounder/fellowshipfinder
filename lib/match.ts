// Eligibility matcher (scaffold). Deterministic rules; the model never decides eligibility.
import data from "@/data/fellowships.json";

export interface Match { fellowship: typeof data.fellowships[number]; score: number; reason: string; }

export function match(profile: { stage: string; subject: string; rankTop1Percent?: boolean }): Match[] {
  const results: Match[] = [];
  for (const f of data.fellowships) {
    let score = 0; const why: string[] = [];
    if (/phd/i.test(profile.stage) && /pmrf|jrf/.test(f.id)) { score += 0.5; why.push("PhD stage"); }
    if (/bsc|bs |ms|bsms|integrated/i.test(profile.stage) && /inspire/.test(f.id)) { score += 0.4; why.push("UG/integrated science stage"); }
    if (profile.rankTop1Percent && /inspire/.test(f.id)) { score += 0.3; why.push("Top-1% Class 12"); }
    if (score > 0) results.push({ fellowship: f, score, reason: why.join("; ") });
  }
  return results.sort((a, b) => b.score - a.score);
}
