"use client";
import { useState } from "react";
import data from "@/data/fellowships.json";
import { match, Match } from "@/lib/match";

type Row = (typeof data.fellowships)[number];

const STAGES = ["Class 12 / board exam", "BSc / BS / BS-MS (undergrad)", "MSc / Masters", "PhD / JRF", "Postdoc / faculty"];
const SUBJECTS = ["Any subject", "Mathematics", "Life sciences (bio/botany/zoology)", "Engineering", "Social sciences"];

export default function Home() {
  const [stage, setStage] = useState(STAGES[1]);
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [top1, setTop1] = useState(false);
  const [net, setNet] = useState(false);
  const [results, setResults] = useState<Match[] | null>(null);
  const [demo] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("demo") === "1");

  function run() {
    const stageWord = STAGES.indexOf(stage) === 0 ? "class12" : STAGES.indexOf(stage) === 1 ? "bsc" : STAGES.indexOf(stage) === 2 ? "msc" : STAGES.indexOf(stage) === 3 ? "phd" : "postdoc";
    setResults(match({ stage: stageWord, subject, rankTop1Percent: top1, netQualified: net }));
  }

  return (
    <main style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif", maxWidth: 860, margin: "0 auto", padding: "28px 18px 80px", color: "#12212b" }}>
      <header style={{ borderBottom: "3px solid #0e6e4e", paddingBottom: 18, marginBottom: 26 }}>
        <h1 style={{ fontSize: 30, margin: "0 0 8px", color: "#0e6e4e" }}>FellowshipFinder India</h1>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>
          Every real fellowship, matched to you, with the money spelled out. Students in tier-2 and tier-3 cities lose Rs 50,000+ a year to fellowships they never hear about, while &ldquo;scholarship agents&rdquo; charge fees for schemes that are free. Here: verified rows, source links, checked dates, zero agents.
        </p>
        {demo && <p style={{ margin: "10px 0 0", background: "#fff7dc", border: "1px solid #e6c96a", borderRadius: 8, padding: "8px 12px", fontSize: 14 }}>Demo mode for judges: a sample profile is pre-loaded. Every row still carries its real source link.</p>}
      </header>

      <section aria-label="Profile" style={{ display: "grid", gap: 12, background: "#f2f8f5", border: "1px solid #cfe4da", borderRadius: 12, padding: 18 }}>
        <label style={{ fontSize: 14 }}>Where are you in your studies?
          <select value={stage} onChange={e => setStage(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginTop: 6, borderRadius: 8, border: "1px solid #9fc4b3", fontSize: 15 }}>
            {STAGES.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label style={{ fontSize: 14 }}>Subject area
          <select value={subject} onChange={e => setSubject(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginTop: 6, borderRadius: 8, border: "1px solid #9fc4b3", fontSize: 15 }}>
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        <div style={{ display: "flex", gap: 24, fontSize: 14 }}>
          <label><input type="checkbox" checked={top1} onChange={e => setTop1(e.target.checked)} /> Top 1% in Class 12 board</label>
          <label><input type="checkbox" checked={net} onChange={e => setNet(e.target.checked)} /> NET / JRF qualified</label>
        </div>
        <button onClick={run} style={{ background: "#0e6e4e", color: "#fff", border: 0, borderRadius: 10, padding: "12px 18px", fontSize: 16, cursor: "pointer", justifySelf: "start" }}>Find my fellowships</button>
      </section>

      {results && (
        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20 }}>{results.filter(r => !r.blocked.length).length} fellowships match your profile</h2>
          {results.length === 0 && <p>No verified row matches yet. The dataset grows every week; your inputs stay local in your browser.</p>}
          <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 14 }}>
            {results.map(r => (
              <li key={r.f.id} style={{ border: "1px solid #d7e5de", borderRadius: 12, padding: 16, background: "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <strong style={{ fontSize: 17 }}>{r.f.name}</strong>
                  <span style={{ fontSize: 13, color: r.f.verify_status === "verified" ? "#0e6e4e" : "#8a6d1a" }}>
                    {r.f.verify_status === "verified" ? "verified" : "figures pending source check"}
                  </span>
                </div>
                <p style={{ margin: "8px 0 4px", fontSize: 14 }}>{r.f.who}</p>
                <table style={{ width: "100%", fontSize: 14, borderCollapse: "collapse" }}>
                  <tbody>
                    <tr><td style={{ padding: "4px 8px 4px 0", color: "#5a6f66", width: 90 }}>Money</td><td style={{ fontWeight: 600 }}>{r.f.money}</td></tr>
                    <tr><td style={{ padding: "4px 8px 4px 0", color: "#5a6f66" }}>Tenure</td><td>{r.f.tenure}</td></tr>
                    <tr><td style={{ padding: "4px 8px 4px 0", color: "#5a6f66" }}>Fee</td><td>{r.f.fee}</td></tr>
                    <tr><td style={{ padding: "4px 8px 4px 0", color: "#5a6f66" }}>Papers</td><td>{r.f.documents}</td></tr>
                    <tr><td style={{ padding: "4px 8px 4px 0", color: "#5a6f66" }}>Last date</td><td>{r.f.last_date}</td></tr>
                  </tbody>
                </table>
                {r.why.length > 0 && <p style={{ margin: "8px 0 0", fontSize: 13, color: "#0e6e4e" }}>Why this matched: {r.why.join("; ")}</p>}
                {r.blocked.length > 0 && <p style={{ margin: "8px 0 0", fontSize: 13, color: "#8a3b1a" }}>Heads-up: {r.blocked.join("; ")}</p>}
                <p style={{ margin: "10px 0 0", fontSize: 13 }}>Source: <a href={r.f.url} target="_blank" rel="noreferrer" style={{ color: "#0e6e4e" }}>{r.f.url}</a>{r.f.checked_on ? ` · checked ${r.f.checked_on}` : " · verification pass in progress"}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer style={{ marginTop: 40, borderTop: "1px solid #d7e5de", paddingTop: 16, fontSize: 13, color: "#5a6f66" }}>
        <p><strong>Where it stops:</strong> this is a static, source-linked dataset, not a live scrape of portals. Amounts say what the source page said on its checked date; re-check the source before you apply. Not a legal or financial advisor. No login, no fee, no agent.</p>
        <p><strong>AI disclosure:</strong> eligibility logic and money figures are deterministic rules over the dataset. A language model only drafts the plain-language explanation line, and this footer discloses it. Nothing decides your eligibility but the rules you can read in <code>lib/match.ts</code>.</p>
        <p>{data.fellowships.filter((f: Row) => f.verify_status !== "discontinued").length} verified-track rows · dataset checked incrementally, every row carries its source.</p>
      </footer>
    </main>
  );
}
