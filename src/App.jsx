import { useState, useEffect } from "react";

const BURG = "#1C0F14";
const ROSE = "#C47F8A";
const ROSE_L = "#E8B4BF";
const DARK2 = "#2A1820";
const DARK3 = "#371F2A";
const MUTED = "#8A6070";
const CREAM = "#FDF5F7";
const GOLD = "#D4A843";

const LJ_CATEGORIES = ["Client Work", "Content Creation", "Business Development", "Program Delivery", "Personal Branding"];

const ALL_USE_CASES = [
  // ---- CLIENT WORK ----
  { id: 1, title: "Discovery Call Prep", desc: "Analyze a client's intake form and social presence to generate tailored discovery call questions, their likely core wound, and three powerful conversation openers.", category: "Client Work", tags: ["High Impact", "Sales"], lj: true, url: "https://claude.ai/new" },
  { id: 2, title: "Session Notes & Summary", desc: "Turn rough voice or text notes from a coaching session into a structured summary with breakthroughs, patterns identified, action items, and a client-ready recap email.", category: "Client Work", tags: ["Efficiency"], lj: true, url: "https://claude.ai/new" },
  { id: 3, title: "Relationship Pattern Analysis", desc: "Given a client's relationship history narrative, generate a clear pattern map — the type of man chosen, the unmet need driving it, the cycle, and the root belief to reprogram.", category: "Client Work", tags: ["High Impact", "Deep Work"], lj: true, url: "https://claude.ai/new" },
  { id: 4, title: "Personalized Homework Builder", desc: "Create a client-specific homework assignment between sessions — journaling prompts, mindset exercises, or boundary scripts — based on what surfaced in the last session.", category: "Client Work", tags: ["Efficiency", "Deep Work"], lj: true, url: "https://claude.ai/new" },
  { id: 5, title: "Progress Tracker Summary", desc: "Synthesize notes across multiple sessions to produce a milestone summary showing how far a client has come — perfect for mid-program check-ins or renewal conversations.", category: "Client Work", tags: ["Retention"], lj: false, url: "https://claude.ai/new" },
  { id: 6, title: "Red Flag Identification Guide", desc: "Build a personalized red flag reference for a client based on her specific patterns — the flags she rationalizes, the ones she misses, and the scripts to exit gracefully.", category: "Client Work", tags: ["Deep Work", "High Impact"], lj: true, url: "https://claude.ai/new" },
  { id: 7, title: "Attachment Style Report", desc: "Take a client's self-described relationship behaviors and generate an accessible attachment style breakdown with practical implications for how they date and what to watch for.", category: "Client Work", tags: ["Assessment"], lj: true, url: "https://claude.ai/new" },
  { id: 8, title: "Boundaries Script Generator", desc: "Co-create word-for-word scripts for a client to enforce a specific boundary she's struggling with — with the exact language, tone, and follow-up response options.", category: "Client Work", tags: ["High Impact"], lj: true, url: "https://claude.ai/new" },
  // ---- CONTENT CREATION ----
  { id: 9, title: "Instagram / LinkedIn Post", desc: "Turn a coaching insight, session breakthrough, or personal story into a scroll-stopping social post in LaTrece's voice — with a hook, body, and call to action.", category: "Content Creation", tags: ["Visibility"], lj: false, url: "https://claude.ai/new" },
  { id: 10, title: "Email Newsletter Draft", desc: "Write a weekly email to the list that opens with a relatable story, delivers a valuable insight on choosing the right partner, and ends with a soft call to book a discovery call.", category: "Content Creation", tags: ["Visibility", "Leads"], lj: true, url: "https://claude.ai/new" },
  { id: 11, title: "Podcast Episode Script", desc: "Generate a full episode outline and talking points on a relationship topic — hook, the core teaching, 2-3 real-world examples, and a listener challenge to close.", category: "Content Creation", tags: ["Visibility", "Authority"], lj: false, url: "https://claude.ai/new" },
  { id: 12, title: "Reel / Short-Form Video Script", desc: "Write a 30-60 second video script on a relationship pattern topic — with a punchy opening line, the insight, and a memorable closing that drives follows or saves.", category: "Content Creation", tags: ["Visibility"], lj: false, url: "https://claude.ai/new" },
  { id: 13, title: "Blog Post Draft", desc: "Write a 700-900 word blog post on a core relationship coaching topic — optimized for professional women searching for answers about why they keep choosing the wrong partner.", category: "Content Creation", tags: ["SEO", "Authority"], lj: false, url: "https://claude.ai/new" },
  { id: 14, title: "Client Success Story", desc: "Turn a client transformation into a compelling case study — without real names. Format it as a story with before/after, the turning point moment, and a quote-ready result.", category: "Content Creation", tags: ["Trust", "Sales"], lj: true, url: "https://claude.ai/new" },
  // ---- BUSINESS DEVELOPMENT ----
  { id: 15, title: "Discovery Call Objection Responses", desc: "Generate calm, confident, empathetic responses to the most common objections — 'I need to think about it,' 'Is this the right time?', 'Can I do this on my own?'", category: "Business Development", tags: ["Sales", "High Impact"], lj: true, url: "https://claude.ai/new" },
  { id: 16, title: "Sales Page Copy", desc: "Write conversion-focused sales page copy for a coaching program — speaking directly to professional women stuck in a pattern, with their exact language, fears, and desires.", category: "Business Development", tags: ["Sales"], lj: true, url: "https://claude.ai/new" },
  { id: 17, title: "Referral Partner Outreach", desc: "Draft a warm outreach message to a therapist, matchmaker, or women's group leader — explaining your work, the ideal referral, and how the partnership benefits her clients.", category: "Business Development", tags: ["Leads", "Partnerships"], lj: true, url: "https://claude.ai/new" },
  { id: 18, title: "Program Proposal Template", desc: "Build a custom proposal for a prospective client after a discovery call — summarizing her specific pattern, the recommended program, the investment, and the transformation she can expect.", category: "Business Development", tags: ["Sales"], lj: true, url: "https://claude.ai/new" },
  { id: 19, title: "Speaking / Podcast Pitch", desc: "Write a compelling pitch for podcast guesting or speaking at a women's event — with your unique angle, what the audience will take away, and social proof framing.", category: "Business Development", tags: ["Authority", "Visibility"], lj: false, url: "https://claude.ai/new" },
  // ---- PROGRAM DELIVERY ----
  { id: 20, title: "Session Curriculum Builder", desc: "Design a full session-by-session curriculum for a coaching program — with the theme, objective, key exercise, and homework for each week.", category: "Program Delivery", tags: ["Efficiency"], lj: false, url: "https://claude.ai/new" },
  { id: 21, title: "Client Self-Assessment Tool", desc: "Build a 10-15 question self-assessment for a new client to complete before session 1 — capturing her relationship history, patterns, and what she actually wants.", category: "Program Delivery", tags: ["Assessment"], lj: true, url: "https://claude.ai/new" },
  { id: 22, title: "Group Coaching Session Prep", desc: "Prepare a structured group session agenda — with an opening prompt, the core teaching, breakout exercise, and group share framework — ready to run in 60-90 minutes.", category: "Program Delivery", tags: ["Efficiency"], lj: false, url: "https://claude.ai/new" },
  { id: 23, title: "Pre-Commitment Checklist", desc: "Generate a comprehensive 'Is He the Right One?' checklist tailored to a specific client's history — covering values, behavior patterns, communication, and long-term alignment.", category: "Program Delivery", tags: ["High Impact", "Deep Work"], lj: true, url: "https://claude.ai/new" },
  // ---- PERSONAL BRANDING ----
  { id: 24, title: "Bio & Speaker Sheet", desc: "Write a compelling bio in LaTrece's voice for different contexts — Instagram, speaking engagements, podcast guest appearances, and media features — in multiple lengths.", category: "Personal Branding", tags: ["Authority"], lj: false, url: "https://claude.ai/new" },
  { id: 25, title: "Brand Voice & Messaging Guide", desc: "Build a personal brand messaging guide — your signature phrases, the words you own, your tone, the transformation you promise, and how to stay consistent across all platforms.", category: "Personal Branding", tags: ["Consistency"], lj: false, url: "https://claude.ai/new" },
  { id: 26, title: "Media Kit Copy", desc: "Draft a press-ready media kit — your story, expertise, the audiences you serve, speaking topics, notable results, and the talking points that make you quotable.", category: "Personal Branding", tags: ["Authority", "Visibility"], lj: false, url: "https://claude.ai/new" },
];

const ALL_CATEGORIES = ["All", ...Array.from(new Set(ALL_USE_CASES.map(u => u.category))).sort()];

const CLIENT_TYPES = ["Professional / Corporate", "Entrepreneur", "Healthcare", "Legal / Finance", "Education", "Creative", "Other"];
const TIERS = ["The Pattern Audit — $497", "Break the Pattern — $3,997", "Committed to the Right One — $8,997", "Prospect / Not Enrolled"];
const STATUSES = ["Lead", "Discovery Call Scheduled", "Discovery Call Done", "Proposal Sent", "Active Client", "Alumni"];

const STATUS_COLORS = {
  "Lead": "#5A4070",
  "Discovery Call Scheduled": "#C47F8A",
  "Discovery Call Done": "#cc9933",
  "Proposal Sent": "#cc7733",
  "Active Client": "#44aa66",
  "Alumni": "#4a6080",
};

const ACTIVITY_TYPES = ["Call", "Email", "Session", "Note", "Follow-up"];
const ACTIVITY_COLORS = { Call: "#C47F8A", Email: "#8877cc", Session: "#44aa66", Note: "#8A6070", "Follow-up": "#cc7733" };

function Badge({ label }) {
  const palette = {
    "Client Work": { bg: "#2a1020", text: ROSE_L },
    "Content Creation": { bg: "#1a1a2e", text: "#8888ff" },
    "Business Development": { bg: "#1e1a08", text: GOLD },
    "Program Delivery": { bg: "#0d2010", text: "#5dd85d" },
    "Personal Branding": { bg: "#1a1518", text: "#cc99cc" },
  };
  const c = palette[label] || { bg: DARK3, text: MUTED };
  return (
    <span style={{ background: c.bg, color: c.text, fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 600, letterSpacing: 0.3 }}>
      {label}
    </span>
  );
}

function Tag({ label }) {
  const palette = { "High Impact": { bg: "#3d0d1a", text: "#ff7799" }, Sales: { bg: "#3d2a08", text: "#ffcc44" }, Leads: { bg: "#0d2a1a", text: "#44cc77" }, Authority: { bg: "#0d1a30", text: "#6699ff" }, Visibility: { bg: "#200d30", text: "#cc77ff" } };
  const c = palette[label] || { bg: DARK3, text: MUTED };
  return <span style={{ background: c.bg, color: c.text, fontSize: 10, padding: "1px 7px", borderRadius: 8, fontWeight: 600 }}>{label}</span>;
}

function UseCase({ uc, lj }) {
  return (
    <div style={{ background: DARK2, border: `1px solid ${lj && uc.lj ? ROSE : DARK3}`, borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10, position: "relative", transition: "border-color 0.2s" }}>
      {lj && uc.lj && (
        <div style={{ position: "absolute", top: 12, right: 12, background: ROSE, color: CREAM, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10, letterSpacing: 0.5 }}>LJ FOCUS</div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        <Badge label={uc.category} />
        {uc.tags.slice(0, 2).map(t => <Tag key={t} label={t} />)}
      </div>
      <div style={{ fontWeight: 700, fontSize: 15, color: CREAM, lineHeight: 1.3 }}>{uc.title}</div>
      <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{uc.desc}</div>
      <a href={uc.url} target="_blank" rel="noreferrer" style={{ marginTop: 2, display: "inline-block", background: `${ROSE}22`, border: `1px solid ${ROSE}55`, color: ROSE_L, fontSize: 12, padding: "5px 14px", borderRadius: 8, textDecoration: "none", fontWeight: 600, transition: "background 0.15s" }}>
        Open in Claude →
      </a>
    </div>
  );
}

function ToolkitTab() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [lj, setLj] = useState(false);

  const filtered = ALL_USE_CASES.filter(u => {
    const q = search.toLowerCase();
    const matchQ = !q || u.title.toLowerCase().includes(q) || u.desc.toLowerCase().includes(q) || u.tags.some(t => t.toLowerCase().includes(q));
    const matchC = cat === "All" || u.category === cat;
    const matchL = !lj || u.lj;
    return matchQ && matchC && matchL;
  });

  return (
    <div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tools…"
          style={{ flex: 1, minWidth: 200, background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 14px", color: CREAM, fontSize: 14, outline: "none" }}
        />
        <select value={cat} onChange={e => setCat(e.target.value)} style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 12px", color: CREAM, fontSize: 13 }}>
          {ALL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={() => setLj(!lj)} style={{ background: lj ? ROSE : DARK3, border: `1px solid ${lj ? ROSE : DARK3}`, borderRadius: 8, padding: "8px 14px", color: lj ? CREAM : MUTED, fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}>
          {lj ? "✦ LJ Focus ON" : "LJ Focus"}
        </button>
        {(search || cat !== "All") && <button onClick={() => { setSearch(""); setCat("All"); }} style={{ background: "transparent", border: `1px solid ${MUTED}`, borderRadius: 8, padding: "8px 12px", color: MUTED, fontSize: 12, cursor: "pointer" }}>Clear</button>}
      </div>
      <div style={{ fontSize: 12, color: MUTED, marginBottom: 14 }}>{filtered.length} of {ALL_USE_CASES.length} tools</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 14 }}>
        {filtered.map(u => <UseCase key={u.id} uc={u} lj={lj} />)}
      </div>
      {filtered.length === 0 && <div style={{ color: MUTED, textAlign: "center", padding: 48, fontSize: 15 }}>No tools match — try clearing filters.</div>}
    </div>
  );
}

const DEFAULT_CLIENT = { name: "", company: "", contact: "", email: "", phone: "", type: "Professional / Corporate", tier: TIERS[3], status: "Lead", goals: "", notes: "", activities: [] };

function ClientModal({ client, onSave, onClose }) {
  const [form, setForm] = useState({ ...DEFAULT_CLIENT, ...client });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const inp = (key, label, placeholder = "", full = false) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, gridColumn: full ? "1/-1" : "auto" }}>
      <label style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{label}</label>
      <input value={form[key] || ""} onChange={e => set(key, e.target.value)} placeholder={placeholder} style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 12px", color: CREAM, fontSize: 13 }} />
    </div>
  );
  const sel = (key, label, opts) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>{label}</label>
      <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 12px", color: CREAM, fontSize: 13 }}>
        {opts.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
  return (
    <div style={{ position: "fixed", inset: 0, background: "#0008", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 16, padding: 28, width: "min(600px, 95vw)", maxHeight: "90vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontWeight: 700, fontSize: 17, color: CREAM, marginBottom: 20 }}>{client.id ? "Edit Client" : "Add Client"}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {inp("name", "Client Name *", "Full name", true)}
          {inp("contact", "Contact Person", "If company")}
          {inp("email", "Email", "email@example.com")}
          {inp("phone", "Phone", "(555) 000-0000")}
          {sel("type", "Client Type", CLIENT_TYPES)}
          {sel("status", "Pipeline Stage", STATUSES)}
          {sel("tier", "Service Tier", TIERS)}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, gridColumn: "1/-1" }}>
            <label style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>Coaching Goals</label>
            <textarea value={form.goals || ""} onChange={e => set("goals", e.target.value)} rows={2} placeholder="What she wants to achieve…" style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 12px", color: CREAM, fontSize: 13, resize: "vertical" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, gridColumn: "1/-1" }}>
            <label style={{ fontSize: 11, color: MUTED, fontWeight: 600 }}>Notes</label>
            <textarea value={form.notes || ""} onChange={e => set("notes", e.target.value)} rows={3} placeholder="Key context, patterns, session history…" style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "8px 12px", color: CREAM, fontSize: 13, resize: "vertical" }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ background: "transparent", border: `1px solid ${MUTED}`, borderRadius: 8, padding: "9px 18px", color: MUTED, cursor: "pointer" }}>Cancel</button>
          <button onClick={() => { if (!form.name.trim()) return; onSave({ ...form, id: client.id || Date.now() }); }} style={{ background: ROSE, border: "none", borderRadius: 8, padding: "9px 22px", color: CREAM, fontWeight: 700, cursor: "pointer" }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function ActivityLog({ client, onAddActivity, onClose }) {
  const [text, setText] = useState("");
  const [type, setType] = useState("Session");
  const activities = client.activities || [];
  return (
    <div style={{ position: "fixed", inset: 0, background: "#0009", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 16, padding: 28, width: "min(540px, 95vw)", maxHeight: "85vh", display: "flex", flexDirection: "column", gap: 16 }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: CREAM }}>{client.name} — Activity Log</div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: MUTED, fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select value={type} onChange={e => setType(e.target.value)} style={{ background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "7px 10px", color: CREAM, fontSize: 13 }}>
            {ACTIVITY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && text.trim()) { onAddActivity(type, text); setText(""); } }} placeholder="Log a session, email, note…" style={{ flex: 1, background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "7px 12px", color: CREAM, fontSize: 13 }} />
          <button onClick={() => { if (text.trim()) { onAddActivity(type, text); setText(""); } }} style={{ background: ROSE, border: "none", borderRadius: 8, padding: "7px 14px", color: CREAM, fontWeight: 700, cursor: "pointer" }}>Add</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, maxHeight: 320 }}>
          {activities.length === 0 && <div style={{ color: MUTED, fontSize: 13, textAlign: "center", padding: 24 }}>No activity yet. Log a session or note above.</div>}
          {[...activities].reverse().map((a, i) => (
            <div key={i} style={{ background: DARK3, borderRadius: 10, padding: "10px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ background: ACTIVITY_COLORS[a.type] || MUTED, color: CREAM, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 8, flexShrink: 0, marginTop: 1 }}>{a.type}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: CREAM, fontSize: 13 }}>{a.text}</div>
                <div style={{ color: MUTED, fontSize: 11, marginTop: 3 }}>{a.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClientCard({ client, onEdit, onDelete, onLog }) {
  return (
    <div style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 14, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
      <div style={{ position: "absolute", top: 14, right: 14 }}>
        <span style={{ background: STATUS_COLORS[client.status] || DARK3, color: CREAM, fontSize: 10, fontWeight: 700, padding: "2px 9px", borderRadius: 10 }}>{client.status}</span>
      </div>
      <div style={{ fontWeight: 700, fontSize: 16, color: CREAM, paddingRight: 100 }}>{client.name}</div>
      {client.contact && <div style={{ fontSize: 12, color: MUTED }}>{client.contact}</div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {client.email && <a href={`mailto:${client.email}`} style={{ color: ROSE_L, fontSize: 12, textDecoration: "none" }}>✉ {client.email}</a>}
        {client.phone && <a href={`tel:${client.phone}`} style={{ color: ROSE_L, fontSize: 12, textDecoration: "none", marginLeft: client.email ? 10 : 0 }}>📞 {client.phone}</a>}
      </div>
      <div style={{ fontSize: 12, color: MUTED }}>{client.type}</div>
      {client.tier && client.tier !== TIERS[3] && <div style={{ fontSize: 11, color: GOLD, fontWeight: 600 }}>{client.tier}</div>}
      {client.goals && <div style={{ fontSize: 12, color: MUTED, fontStyle: "italic", lineHeight: 1.5 }}>"{client.goals}"</div>}
      {client.activities && client.activities.length > 0 && (
        <div style={{ fontSize: 11, color: MUTED }}>Last: {client.activities[client.activities.length - 1].text.slice(0, 55)}…</div>
      )}
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <button onClick={() => onLog(client)} style={{ flex: 1, background: `${ROSE}22`, border: `1px solid ${ROSE}44`, borderRadius: 8, padding: "6px 10px", color: ROSE_L, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Activity Log</button>
        <button onClick={() => onEdit(client)} style={{ flex: 1, background: DARK3, border: `1px solid ${DARK3}`, borderRadius: 8, padding: "6px 10px", color: MUTED, fontSize: 12, cursor: "pointer" }}>Edit</button>
        <button onClick={() => onDelete(client.id)} style={{ background: "transparent", border: `1px solid #442222`, borderRadius: 8, padding: "6px 10px", color: "#aa4444", fontSize: 12, cursor: "pointer" }}>✕</button>
      </div>
    </div>
  );
}

function PipelineView({ clients, onEdit, onLog }) {
  return (
    <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 12 }}>
      {STATUSES.map(status => {
        const col = clients.filter(c => c.status === status);
        return (
          <div key={status} style={{ minWidth: 220, flex: "0 0 220px" }}>
            <div style={{ background: STATUS_COLORS[status] || DARK3, borderRadius: "8px 8px 0 0", padding: "7px 12px", display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: CREAM, fontSize: 11, fontWeight: 700 }}>{status}</span>
              <span style={{ color: CREAM, fontSize: 11 }}>{col.length}</span>
            </div>
            <div style={{ background: DARK3, borderRadius: "0 0 8px 8px", padding: 10, display: "flex", flexDirection: "column", gap: 8, minHeight: 80 }}>
              {col.map(c => (
                <div key={c.id} style={{ background: DARK2, borderRadius: 8, padding: "10px 12px", cursor: "pointer" }} onClick={() => onEdit(c)}>
                  <div style={{ color: CREAM, fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                  {c.tier && c.tier !== TIERS[3] && <div style={{ color: GOLD, fontSize: 10, marginTop: 3 }}>{c.tier.split("—")[0].trim()}</div>}
                  {c.email && <div style={{ marginTop: 4 }}><a href={`mailto:${c.email}`} style={{ color: ROSE_L, fontSize: 11, textDecoration: "none" }} onClick={e => e.stopPropagation()}>✉</a></div>}
                  <button onClick={e => { e.stopPropagation(); onLog(c); }} style={{ marginTop: 6, background: "transparent", border: `1px solid ${DARK3}`, borderRadius: 6, padding: "3px 8px", color: MUTED, fontSize: 10, cursor: "pointer" }}>Log</button>
                </div>
              ))}
              {col.length === 0 && <div style={{ color: MUTED, fontSize: 11, textAlign: "center", padding: "12px 0" }}>—</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ClientsTab() {
  const [clients, setClients] = useState(() => { try { return JSON.parse(localStorage.getItem("lj_clients") || "[]"); } catch { return []; } });
  const [modal, setModal] = useState(null);
  const [logClient, setLogClient] = useState(null);
  const [view, setView] = useState("grid");
  const [delConfirm, setDelConfirm] = useState(null);

  useEffect(() => { localStorage.setItem("lj_clients", JSON.stringify(clients)); }, [clients]);

  const save = c => {
    setClients(prev => c.id && prev.find(x => x.id === c.id) ? prev.map(x => x.id === c.id ? c : x) : [...prev, c]);
    setModal(null);
  };
  const del = id => { setClients(p => p.filter(x => x.id !== id)); setDelConfirm(null); };
  const addActivity = (cid, type, text) => {
    const date = new Date().toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
    setClients(p => p.map(x => x.id === cid ? { ...x, activities: [...(x.activities || []), { type, text, date }] } : x));
    setLogClient(c => c && c.id === cid ? { ...c, activities: [...(c.activities || []), { type, text, date }] } : c);
  };

  const active = clients.filter(c => c.status === "Active Client").length;
  const leads = clients.filter(c => ["Lead", "Discovery Call Scheduled", "Discovery Call Done", "Proposal Sent"].includes(c.status)).length;
  const alumni = clients.filter(c => c.status === "Alumni").length;

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {[["Total", clients.length, ROSE], ["Active Clients", active, "#44aa66"], ["In Pipeline", leads, GOLD], ["Alumni", alumni, "#6699ff"]].map(([label, count, color]) => (
          <div key={label} style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 12, padding: "12px 20px", minWidth: 120, textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color }}>{count}</div>
            <div style={{ fontSize: 11, color: MUTED, marginTop: 2 }}>{label}</div>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["grid", "pipeline"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ background: view === v ? ROSE : DARK3, border: "none", borderRadius: 8, padding: "8px 14px", color: view === v ? CREAM : MUTED, fontWeight: 600, fontSize: 12, cursor: "pointer", textTransform: "capitalize" }}>{v}</button>
          ))}
          <button onClick={() => setModal({})} style={{ background: ROSE, border: "none", borderRadius: 8, padding: "8px 18px", color: CREAM, fontWeight: 700, fontSize: 13, cursor: "pointer", marginLeft: 4 }}>+ Add Client</button>
        </div>
      </div>

      {clients.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: MUTED }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>♥</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: CREAM, marginBottom: 8 }}>No clients yet</div>
          <div style={{ fontSize: 13 }}>Add your first coaching client to start tracking.</div>
        </div>
      )}

      {view === "grid" && clients.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
          {clients.map(c => (
            <ClientCard key={c.id} client={c}
              onEdit={cl => setModal(cl)}
              onDelete={id => setDelConfirm(id)}
              onLog={cl => setLogClient(cl)} />
          ))}
        </div>
      )}

      {view === "pipeline" && clients.length > 0 && (
        <PipelineView clients={clients} onEdit={cl => setModal(cl)} onLog={cl => setLogClient(cl)} />
      )}

      {modal !== null && (
        <ClientModal client={modal} onSave={save} onClose={() => setModal(null)} />
      )}
      {logClient && (
        <ActivityLog client={logClient} onAddActivity={(type, text) => addActivity(logClient.id, type, text)} onClose={() => setLogClient(null)} />
      )}
      {delConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "#0008", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: DARK2, borderRadius: 14, padding: 28, maxWidth: 360, textAlign: "center" }}>
            <div style={{ color: CREAM, fontWeight: 700, marginBottom: 10 }}>Delete this client?</div>
            <div style={{ color: MUTED, fontSize: 13, marginBottom: 20 }}>This can't be undone.</div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button onClick={() => setDelConfirm(null)} style={{ background: DARK3, border: "none", borderRadius: 8, padding: "8px 18px", color: MUTED, cursor: "pointer" }}>Cancel</button>
              <button onClick={() => del(delConfirm)} style={{ background: "#882222", border: "none", borderRadius: 8, padding: "8px 18px", color: CREAM, fontWeight: 700, cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const QUALIFICATION_ITEMS = [
  { id: "q1", label: "She is a professional woman, 35–55, earning her own income" },
  { id: "q2", label: "She has a clear pattern of choosing unavailable or incompatible partners" },
  { id: "q3", label: "She's currently single or recently ended a relationship" },
  { id: "q4", label: "She wants a committed, long-term relationship — not casual dating" },
  { id: "q5", label: "She's ready to look inward, not just 'fix' the men she chooses" },
  { id: "q6", label: "She can make a financial investment in herself (not in financial crisis)" },
  { id: "q7", label: "She is NOT currently in an unsafe or actively abusive situation (refer to crisis resources first)" },
  { id: "q8", label: "She has some prior therapy or personal growth experience (coachable foundation)" },
  { id: "q9", label: "She can commit to the full program timeline without major life disruptions" },
  { id: "q10", label: "She's open to being challenged and receiving direct feedback" },
];

const OUTREACH_TEMPLATES = [
  {
    id: "t1",
    label: "Cold DM — Instagram / LinkedIn",
    subject: "",
    body: `Hi [Name],

Your [profile / post about X] caught my attention and I had to reach out.

I work with professional women who keep finding themselves in the same type of relationship — smart, successful women who have everything together except this one area of their life.

Sound familiar? You may not even realize there's a pattern at play.

I'm LaTrece Jones, a relationship coach, and I help women like you identify exactly why they keep choosing the wrong man — so they can break the cycle before making a commitment they'll regret.

If this resonates, I'd love to have a quick 20-minute conversation — no pressure, no pitch. Just clarity.

Would that be of interest?

— LaTrece`,
  },
  {
    id: "t2",
    label: "Post-Webinar / Event Follow-Up",
    subject: "Great connecting at [Event] — a thought for you",
    body: `Hi [Name],

It was so great to [meet you / see you in the room] at [Event Name] last [day].

What you shared about [specific thing they said] really stayed with me.

That moment — when a successful woman realizes the relationship area of her life feels out of her control — is exactly why I do this work.

I help professional women identify the unconscious patterns driving their relationship choices, so they stop committing to the wrong man and start attracting the right one.

I have a few spots opening up for my private coaching program, and I thought of you.

Would you be open to a 20-minute discovery call this week? I think you'd walk away with a lot of clarity, regardless of next steps.

Warmly,
LaTrece Jones
Relationship Coach
[calendly link]`,
  },
  {
    id: "t3",
    label: "Post-Discovery Call Follow-Up",
    subject: "Your next step, [Name]",
    body: `Hi [Name],

It was such an honor to speak with you today.

What you shared about [specific thing from call] confirmed for me that you are exactly who I do this work for.

Based on our conversation, I believe the [Program Name] is the right fit for you. Here's what I see for you:

The pattern at play: [brief summary of what you observed]
What shifts when we work together: [2-3 transformation points]
The program: [Name], [duration], [what's included]
Investment: [tier price]

The women I work with who get the most dramatic results are the ones who stop waiting for the right time and decide that now is the time.

You can confirm your spot here: [link]

Questions? Reply to this email or book a follow-up call: [link]

I'm rooting for you,
LaTrece`,
  },
  {
    id: "t4",
    label: "Referral Partner Outreach (Therapist / Matchmaker)",
    subject: "A referral partnership that serves your clients",
    body: `Hi [Name],

I came across your work on [platform/referral] and I'm impressed by how you show up for [their niche].

I'm LaTrece Jones — I'm a relationship coach who works specifically with professional women stuck in a pattern of choosing the wrong partner before they commit.

The women I work with often come to me after therapy has helped them understand the why — but they still need the practical, present-tense coaching to break the cycle in real time.

I think there's a natural synergy between what you do and what I offer. If you have clients who are ready for that next layer of support, I'd love to explore a formal or informal referral relationship.

I offer a 20-minute call for anyone you refer so they can experience the work before they invest — zero risk to your client.

Would a 15-minute conversation this week work?

— LaTrece Jones
LaTrece Jones Coaching
[website] | [phone]`,
  },
];

function PlaybookTab() {
  const [activeSec, setActiveSec] = useState("tiers");
  const [checks, setChecks] = useState({});
  const [copied, setCopied] = useState(null);

  const score = Object.values(checks).filter(Boolean).length;

  const toggleCheck = id => setChecks(p => ({ ...p, [id]: !p[id] }));

  const copyTemplate = (id, body, subject) => {
    const text = subject ? `Subject: ${subject}\n\n${body}` : body;
    navigator.clipboard.writeText(text).then(() => { setCopied(id); setTimeout(() => setCopied(null), 2000); });
  };

  const sections = [
    { id: "tiers", label: "Service Tiers" },
    { id: "checklist", label: "Qualification Checklist" },
    { id: "templates", label: "Outreach Templates" },
    { id: "frameworks", label: "Quick Reference" },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSec(s.id)} style={{ background: activeSec === s.id ? ROSE : DARK3, border: "none", borderRadius: 8, padding: "8px 18px", color: activeSec === s.id ? CREAM : MUTED, fontWeight: activeSec === s.id ? 700 : 500, cursor: "pointer", fontSize: 13 }}>{s.label}</button>
        ))}
      </div>

      {activeSec === "tiers" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {[
            { label: "T1 — The Pattern Audit", price: "$497", duration: "One 90-Min Intensive", badge: "Quick Win", color: "#2a1820", accent: ROSE, items: ["Deep dive into relationship history", "Pattern identification framework", "Written Pattern Audit Report", "Top 3 behavioral shifts to implement now", "30-day follow-up voice note support"] },
            { label: "T2 — Break the Pattern", price: "$3,997", duration: "8-Week 1:1 Coaching", badge: "Most Popular", color: "#1e1818", accent: GOLD, items: ["8 weekly 60-min coaching sessions", "Full pattern and attachment analysis", "Personalized homework after each session", "Red Flag identification guide", "Boundaries scripts for real situations", "Voxer/text support between sessions", "Relationship readiness assessment at close"] },
            { label: "T3 — Committed to the Right One", price: "$8,997", duration: "6-Month VIP Program", badge: "Full Transformation", color: "#1a1a10", accent: "#44aa66", items: ["Everything in T2", "12 bi-weekly 90-min VIP sessions", "Unlimited Voxer support M–F", "Dating strategy & decision-making support", "Pre-commitment decision review", "Done-with-you outreach review", "Alumni community access for life", "2 emergency sessions included"] },
          ].map(t => (
            <div key={t.label} style={{ background: t.color, border: `1px solid ${t.accent}44`, borderRadius: 16, padding: "24px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: CREAM }}>{t.label}</div>
                <span style={{ background: t.accent, color: CREAM, fontSize: 10, fontWeight: 700, padding: "2px 9px", borderRadius: 10 }}>{t.badge}</span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: t.accent }}>{t.price}</div>
              <div style={{ fontSize: 12, color: MUTED }}>{t.duration}</div>
              <div style={{ height: 1, background: DARK3 }} />
              <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
                {t.items.map((item, i) => <li key={i} style={{ color: MUTED, fontSize: 12, lineHeight: 1.5 }}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {activeSec === "checklist" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ color: CREAM, fontWeight: 700, fontSize: 15 }}>Ideal Client Qualification</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: score >= 7 ? "#44aa66" : score >= 5 ? GOLD : ROSE }}>{score}/10</div>
              <div style={{ fontSize: 12, color: score >= 7 ? "#44aa66" : score >= 5 ? GOLD : ROSE }}>{score >= 7 ? "Qualified ✓" : score >= 5 ? "Potential" : "Not Yet Ready"}</div>
              <button onClick={() => setChecks({})} style={{ background: "transparent", border: `1px solid ${MUTED}`, borderRadius: 7, padding: "4px 11px", color: MUTED, fontSize: 11, cursor: "pointer" }}>Reset</button>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {QUALIFICATION_ITEMS.map(item => (
              <div key={item.id} onClick={() => toggleCheck(item.id)} style={{ background: checks[item.id] ? `${ROSE}18` : DARK2, border: `1px solid ${checks[item.id] ? ROSE : DARK3}`, borderRadius: 10, padding: "12px 16px", display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", transition: "all 0.15s" }}>
                <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${checks[item.id] ? ROSE : MUTED}`, background: checks[item.id] ? ROSE : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, transition: "all 0.15s" }}>
                  {checks[item.id] && <span style={{ color: CREAM, fontSize: 12, fontWeight: 700 }}>✓</span>}
                </div>
                <div style={{ color: checks[item.id] ? CREAM : MUTED, fontSize: 13, lineHeight: 1.5 }}>{item.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, background: DARK2, borderRadius: 12, padding: "14px 18px" }}>
            <div style={{ color: CREAM, fontWeight: 700, marginBottom: 6 }}>Scoring Guide</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[["8–10 ✓", "Strongly qualified — recommend T2 or T3", "#44aa66"], ["5–7 ◉", "Potential — deeper discovery needed", GOLD], ["0–4 ✗", "Not ready — nurture or refer out", ROSE]].map(([score, desc, color]) => (
                <div key={score} style={{ background: DARK3, borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ color, fontWeight: 700, fontSize: 13 }}>{score}</div>
                  <div style={{ color: MUTED, fontSize: 11, marginTop: 4 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSec === "templates" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {OUTREACH_TEMPLATES.map(t => (
            <div key={t.id} style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 14, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: CREAM }}>{t.label}</div>
                <button onClick={() => copyTemplate(t.id, t.body, t.subject)} style={{ background: copied === t.id ? "#44aa66" : `${ROSE}22`, border: `1px solid ${copied === t.id ? "#44aa66" : ROSE}55`, borderRadius: 8, padding: "5px 14px", color: copied === t.id ? CREAM : ROSE_L, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>
                  {copied === t.id ? "Copied ✓" : "Copy Template"}
                </button>
              </div>
              {t.subject && <div style={{ fontSize: 12, color: GOLD }}>Subject: {t.subject}</div>}
              <pre style={{ color: MUTED, fontSize: 12, lineHeight: 1.7, whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0, background: DARK3, borderRadius: 8, padding: "14px 16px", maxHeight: 220, overflowY: "auto" }}>{t.body}</pre>
            </div>
          ))}
        </div>
      )}

      {activeSec === "frameworks" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
          {[
            { title: "The Pattern Loop", color: ROSE, items: ["1. Early wound / unmet need", "2. Attracted to what 'feels familiar'", "3. Rationalizes red flags", "4. Commits too soon or stays too long", "5. Relationship ends → confirms the wound", "6. Cycle repeats without intervention"] },
            { title: "The 3 Wrong-Man Archetypes", color: GOLD, items: ["The Emotionally Unavailable Man — she chases what she can't fully have", "The Fixer-Upper — her love is conditional on 'potential'", "The Love Bomber — intensity she mistakes for connection; burns out fast"] },
            { title: "5 Pre-Commitment Questions", color: "#6699ff", items: ["1. Do his actions consistently match his words?", "2. Do I feel safe being fully myself around him?", "3. Have I seen how he handles conflict and disappointment?", "4. Are my core values aligned — not just compatible hobbies?", "5. Am I choosing him freely, or from fear of starting over?"] },
            { title: "Crisis Referral Resources", color: "#cc5577", items: ["National DV Hotline: 1-800-799-7233", "Crisis Text Line: Text HOME to 741741", "SAMHSA Helpline: 1-800-662-4357", "Psychology Today therapist finder", "BetterHelp / Talkspace for immediate access"] },
          ].map(box => (
            <div key={box.title} style={{ background: DARK2, border: `1px solid ${DARK3}`, borderRadius: 14, padding: "18px 20px" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: box.color, marginBottom: 12 }}>{box.title}</div>
              <ol style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 7 }}>
                {box.items.map((item, i) => <li key={i} style={{ color: MUTED, fontSize: 12, lineHeight: 1.5 }}>{item}</li>)}
              </ol>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("toolkit");

  const tabs = [
    { id: "toolkit", label: "AI Toolkit" },
    { id: "clients", label: "Client Folders" },
    { id: "playbook", label: "Playbook" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: BURG, color: CREAM, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: DARK2, borderBottom: `1px solid ${DARK3}`, padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: ROSE, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, color: CREAM }}>LJ</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, color: CREAM, letterSpacing: 0.3 }}>LaTrece Jones Coaching</div>
                <div style={{ fontSize: 11, color: GOLD, fontStyle: "italic", letterSpacing: 0.3, marginBottom: 2 }}>Here the cape comes off</div>
                <div style={{ fontSize: 11, color: MUTED, letterSpacing: 1, textTransform: "uppercase" }}>Relationship Coach · Intelligence Hub</div>
              </div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: MUTED, textAlign: "right", lineHeight: 1.6 }}>
            Helping Professional Women<br />
            <span style={{ color: ROSE_L }}>Stop Choosing the Wrong Man</span>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 0, borderTop: `1px solid ${DARK3}` }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ background: "transparent", border: "none", borderBottom: tab === t.id ? `2px solid ${ROSE}` : "2px solid transparent", padding: "12px 22px", color: tab === t.id ? ROSE_L : MUTED, fontWeight: tab === t.id ? 700 : 500, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 24px" }}>
        {tab === "toolkit" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: CREAM }}>AI Toolkit</div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>26 Claude use cases built for your coaching practice. Turn on LJ Focus to see your highest-impact tools.</div>
            </div>
            <ToolkitTab />
          </div>
        )}
        {tab === "clients" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: CREAM }}>Client Folders</div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>Your coaching CRM. Track every client from lead to alumni — with session activity, pipeline stage, and one-click contact.</div>
            </div>
            <ClientsTab />
          </div>
        )}
        {tab === "playbook" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: CREAM }}>Playbook</div>
              <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>Your service tiers, qualification checklist, outreach templates, and quick-reference frameworks — all in one place.</div>
            </div>
            <PlaybookTab />
          </div>
        )}
      </div>
    </div>
  );
}
