// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Textarea, Label, Badge, Avatar, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, FileText, Clock, Edit, Download, AlertCircle, CheckCircle } = Icons;

const COURSE = "STAT 204 Inference and Sampling";
const ROSTER_SIZE = 11;

const SUBMISSIONS = [
  { id: "SUB-4471", name: "Aarav Menon", email: "aarav.menon@student.quorq.ai", work: "PDF, hypothesis-brief.pdf", submitted: "6 Dec, 19:12", late: false, excerpt: null },
  { id: "SUB-4472", name: "Diya Shah", email: "diya.shah@student.quorq.ai", work: "Typed answer, 612 words", submitted: "8 Dec, 23:41", late: true, excerpt: "I ran a two-sample t-test on the rainfall panel. The p-value of 0.021 is below the 0.05 threshold, so I reject the null that the two districts share a mean." },
  { id: "SUB-4473", name: "Rohan Bhatia", email: "rohan.bhatia@student.quorq.ai", work: "Slides, week7-rohan.pptx", submitted: "7 Dec, 08:05", late: false, excerpt: null },
  { id: "SUB-4474", name: "Ishita Nair", email: "ishita.nair@student.quorq.ai", work: "PDF, inference-case.pdf", submitted: "8 Dec, 11:20", late: false, excerpt: null },
  { id: "SUB-4475", name: "Kabir Sethi", email: "kabir.sethi@student.quorq.ai", work: "Document, kabir-week7.docx", submitted: "9 Dec, 01:55", late: true, excerpt: null },
  { id: "SUB-4476", name: "Meera Krishnan", email: "meera.krishnan@student.quorq.ai", work: "Typed answer, 418 words", submitted: "5 Dec, 16:30", late: false, excerpt: "Sample size 240, confidence interval 95 percent. The margin of error works out to 3.1 marks either side of the class mean." },
  { id: "SUB-4477", name: "Zoya Qureshi", email: "zoya.qureshi@student.quorq.ai", work: "PDF, version 2 of 2", submitted: "8 Dec, 21:02", late: false, excerpt: null },
  { id: "SUB-4478", name: "Vikram Iyer", email: "vikram.iyer@student.quorq.ai", work: "Image, scanned-sheet.jpg", submitted: "9 Dec, 07:48", late: true, excerpt: null },
];

const NOT_SUBMITTED = [
  { id: "ST-209", title: "Nikhil Raut", subtitle: "nikhil.raut@student.quorq.ai", meta: "Enrolled 2 Sep 2026", badge: "Nothing submitted" },
  { id: "ST-214", title: "Sana Deshpande", subtitle: "sana.deshpande@student.quorq.ai", meta: "Opened the brief 7 Dec", badge: "Nothing submitted" },
  { id: "ST-221", title: "Arjun Pillai", subtitle: "arjun.pillai@student.quorq.ai", meta: "Enrolled 14 Sep 2026", badge: "Nothing submitted" },
];

const COLUMNS = [
  { key: "name", label: "Student" },
  { key: "work", label: "Work" },
  { key: "submitted", label: "Submitted" },
  { key: "marks", label: "Marks" },
  { key: "status", label: "Status" },
];

const INITIAL_GRADES = {
  "SUB-4471": { marks: 16, feedback: "Clear test choice. State the assumptions behind the t-test before you apply it." },
  "SUB-4474": { marks: 18, feedback: "Strongest reading of the confidence interval in the class. Check the rounding in table 2." },
  "SUB-4476": { marks: 12, feedback: "The arithmetic is right but the conclusion does not follow from the interval you computed." },
};

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.accentColor;
  const fg = brand.primaryColor;
  const bg = brand.backgroundColor;
  const muted = "rgba(36,36,38,0.68)";
  const hair = "1px solid rgba(36,36,38,0.18)";
  const surface = "rgba(36,36,38,0.035)";

  const [tab, setTab] = React.useState("submissions");
  const [grades, setGrades] = React.useState(INITIAL_GRADES);
  const [releasedAt, setReleasedAt] = React.useState(null);
  const [confirmRelease, setConfirmRelease] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState(null);
  const [marks, setMarks] = React.useState("");
  const [feedback, setFeedback] = React.useState("");
  const [error, setError] = React.useState(null);
  const [flash, setFlash] = React.useState(null);
  const [meta, setMeta] = React.useState({
    title: "Week 7: Hypothesis testing case study",
    instructions: "Work through the rainfall panel in the shared dataset. State your null and alternative hypotheses, run the test you think fits, and write up the decision in under 700 words.",
    due_date: "8 Dec 2026, 23:59",
    max_marks: 20,
    submission_type: "File upload or typed answer",
    reminders_enabled: true,
  });
  const [detailNote, setDetailNote] = React.useState(null);

  const max = Number(meta.max_marks) || 20;
  const gradedCount = Object.keys(grades).length;
  const ungraded = SUBMISSIONS.length - gradedCount;
  const lateCount = SUBMISSIONS.filter((s) => s.late).length;
  const selected = SUBMISSIONS.find((s) => s.id === selectedId) || null;

  React.useEffect(() => {
    if (!confirmRelease) return;
    const onKey = (e) => { if (e.key === "Escape") setConfirmRelease(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmRelease]);

  const rows = SUBMISSIONS.map((s) => {
    const g = grades[s.id];
    return {
      id: s.id,
      name: s.name,
      work: s.work,
      submitted: s.submitted + (s.late ? "  (late)" : ""),
      marks: g ? g.marks + " / " + max : "not marked",
      status: g ? (releasedAt ? "Released" : "Marked, held back") : "Needs marking",
    };
  });

  const pick = (id) => {
    const g = grades[id];
    setSelectedId(id);
    setMarks(g ? String(g.marks) : "");
    setFeedback(g ? g.feedback : "");
    setError(null);
    setFlash(null);
  };

  const saveGrade = (e) => {
    e.preventDefault();
    const raw = marks.trim();
    if (raw === "") { setError("Enter a mark between 0 and " + max + " before saving."); return; }
    const n = Number(raw);
    if (Number.isNaN(n)) { setError("Marks must be a number. Valid range is 0 to " + max + "."); return; }
    if (n < 0 || n > max) { setError("Marks must be between 0 and " + max + ". You entered " + raw + "."); return; }
    setError(null);
    setGrades({ ...grades, [selectedId]: { marks: n, feedback: feedback.trim() } });
    setFlash("Saved " + n + " / " + max + " for " + selected.name + ". Held back until you release.");
  };

  const release = () => {
    setReleasedAt("10 Dec 2026, 14:36 IST");
    setConfirmRelease(false);
    setFlash(null);
  };

  const stamp = (value) => (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center"
      style={{ fontFamily: brand.fontHeading, fontSize: "30px", color: ink, border: "2px solid " + ink, borderRadius: "99px", width: "84px", height: "52px", transform: "rotate(-6deg)", fontVariantNumeric: "tabular-nums" }}
    >
      {value}/{max}
    </span>
  );

  const h2 = { fontFamily: brand.fontHeading, fontSize: "27px", color: fg, lineHeight: 1.2 };

  return (
    <div data-screen className="min-h-full px-4 py-6 sm:px-6" style={{ fontFamily: brand.fontBody, backgroundColor: bg, color: fg, fontSize: "16px" }}>
      <style>{`
        [data-screen] :focus-visible { outline: 2px solid ${ink}; outline-offset: 2px; }
        @keyframes smsRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        [data-rise] { animation: smsRise 450ms cubic-bezier(0.2, 0.9, 0.2, 1.3) both; }
        @media (prefers-reduced-motion: reduce) { [data-rise] { animation: none; } }
      `}</style>

      <div className="mx-auto w-full" style={{ maxWidth: "1560px" }}>
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2" style={{ fontSize: "15px", color: muted }}>
          <button className="underline underline-offset-4" style={{ color: muted }} onClick={() => navigate("instructor-dashboard")}>Teaching dashboard</button>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{COURSE}</span>
          <ChevronRight size={14} aria-hidden="true" />
          <span style={{ color: fg }}>Week 7</span>
        </nav>

        {/* Hero band */}
        <section data-rise className="px-6 py-8 sm:px-10" style={{ backgroundColor: ink, color: bg, borderRadius: "31px", boxShadow: "rgba(0, 0, 0, 0.55) 0px 40px 70px -30px" }}>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <p style={{ fontSize: "15px", color: "rgba(236,235,231,0.78)" }}>{COURSE}, {ROSTER_SIZE} students enrolled</p>
              <h1 className="mt-2" style={{ fontFamily: brand.fontHeading, fontSize: "30px", lineHeight: 1.15 }}>{meta.title}</h1>
              <dl className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-3" style={{ fontSize: "15px", fontVariantNumeric: "tabular-nums" }}>
                <div><dt style={{ color: "rgba(236,235,231,0.72)" }}>Deadline</dt><dd className="mt-1">{meta.due_date} IST</dd></div>
                <div><dt style={{ color: "rgba(236,235,231,0.72)" }}>Out of</dt><dd className="mt-1">{max} marks</dd></div>
                <div><dt style={{ color: "rgba(236,235,231,0.72)" }}>Accepts</dt><dd className="mt-1">{meta.submission_type}</dd></div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge style={{ backgroundColor: "rgba(236,235,231,0.14)", color: bg, border: "1px solid rgba(236,235,231,0.4)", borderRadius: "99px", fontSize: "15px" }}>Deadline passed</Badge>
                <Badge style={{ backgroundColor: releasedAt ? bg : "transparent", color: releasedAt ? ink : bg, border: "1px solid rgba(236,235,231,0.4)", borderRadius: "99px", fontSize: "15px" }}>
                  {releasedAt ? "Grades released " + releasedAt : "Grades held back from students"}
                </Badge>
              </div>
            </div>

            <div className="lg:text-right">
              <Button
                onClick={() => setConfirmRelease(true)}
                disabled={gradedCount === 0 || !!releasedAt}
                className="w-full justify-center sm:w-auto"
                style={{ backgroundColor: gradedCount === 0 || releasedAt ? "rgba(236,235,231,0.25)" : bg, color: gradedCount === 0 || releasedAt ? "rgba(236,235,231,0.7)" : ink, borderRadius: "99px", minHeight: "48px", padding: "0 28px", fontSize: "16px", fontWeight: 600 }}
              >
                <Check size={16} aria-hidden="true" /> {releasedAt ? "Grades released" : "Release " + gradedCount + " grades"}
              </Button>
              <p className="mt-3" style={{ fontSize: "15px", color: "rgba(236,235,231,0.78)" }}>
                {releasedAt
                  ? "Students were emailed their marks and feedback."
                  : ungraded > 0
                    ? ungraded + " submissions still need marks. You can release what is marked now."
                    : "Everything is marked. Release when you are ready."}
              </p>
            </div>
          </div>
        </section>

        {confirmRelease ? (
          <div data-rise role="alertdialog" aria-labelledby="rel-h" className="mt-4 px-6 py-5" style={{ border: "1px solid " + ink, borderRadius: "31px", backgroundColor: surface }}>
            <h2 id="rel-h" style={h2}>Release {gradedCount} grades?</h2>
            <p className="mt-2" style={{ fontSize: "16px", color: muted, maxWidth: "62ch" }}>
              The {gradedCount} marked students see their marks and feedback straight away and get an email. The {ungraded} unmarked submissions stay hidden until you mark and release them.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button autoFocus onClick={release} style={{ backgroundColor: ink, color: bg, borderRadius: "99px", minHeight: "44px", padding: "0 24px" }}>Release grades</Button>
              <Button onClick={() => setConfirmRelease(false)} style={{ backgroundColor: "transparent", color: fg, border: hair, borderRadius: "99px", minHeight: "44px", padding: "0 24px" }}>Keep them hidden</Button>
            </div>
          </div>
        ) : null}

        {/* Three counts */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }}>
          <Stat className="px-6 py-5" label="Submissions in" value={SUBMISSIONS.length + " of " + ROSTER_SIZE} hint={NOT_SUBMITTED.length + " students have not submitted"} />
          <Stat className="px-6 py-5" label="Waiting for marks" value={String(ungraded)} hint={gradedCount + " marked so far"} />
          <Stat className="px-6 py-5" label="Flagged late" value={String(lateCount)} hint="Submitted after 8 Dec, 23:59 IST" />
        </div>

        <div className="mt-8">
          <Tabs
            tabs={[
              { key: "submissions", label: "Submissions (" + SUBMISSIONS.length + ")" },
              { key: "details", label: "Assignment details" },
              { key: "missing", label: "Not submitted (" + NOT_SUBMITTED.length + ")" },
            ]}
            active={tab}
            onChange={setTab}
          />
        </div>

        {tab === "submissions" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <section aria-labelledby="sub-h">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id="sub-h" style={h2}>Who has handed in</h2>
                <p className="flex items-center gap-2" style={{ fontSize: "15px", color: muted }}>
                  <Clock size={14} aria-hidden="true" /> Synced 14:32 IST
                </p>
              </div>
              <div className="mt-4" style={{ border: hair, borderRadius: "31px", overflow: "hidden", backgroundColor: surface }}>
                <DataTable
                  columns={COLUMNS}
                  rows={rows}
                  searchKeys={["name", "work"]}
                  filterKey="status"
                  pageSize={8}
                  state="ready"
                  emptyText="No one matches that search. Clear it to see all 8 submissions."
                  onRowClick={(r) => pick(r.id)}
                />
              </div>
              <p className="mt-3" style={{ fontSize: "15px", color: muted }}>Pick a row to record marks and feedback for that student.</p>
            </section>

            <section aria-labelledby="mark-h" data-rise key={selectedId || "none"} className="px-6 py-6" style={{ border: hair, borderRadius: "31px", backgroundColor: surface }}>
              <h2 id="mark-h" style={h2}>Marking</h2>
              {!selected ? (
                <div className="mt-4">
                  <Empty
                    title="No student picked yet"
                    description={"Choose a name from the submission list. Marks and feedback save here and stay hidden from the student until you release the assignment."}
                  />
                </div>
              ) : (
                <div className="mt-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Avatar name={selected.name} />
                      <div>
                        <p style={{ fontSize: "16px", fontWeight: 600 }}>{selected.name}</p>
                        <p style={{ fontSize: "15px", color: muted }}>{selected.email}</p>
                      </div>
                    </div>
                    <Button aria-label="Close marking panel" onClick={() => setSelectedId(null)} style={{ backgroundColor: "transparent", color: fg, border: hair, borderRadius: "99px", width: "44px", height: "44px", padding: 0 }}>
                      <X size={16} aria-hidden="true" />
                    </Button>
                  </div>

                  <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2" style={{ fontSize: "15px", fontVariantNumeric: "tabular-nums" }}>
                    <dt style={{ color: muted }}>Work</dt>
                    <dd className="flex items-center gap-2"><FileText size={14} aria-hidden="true" />{selected.work}</dd>
                    <dt style={{ color: muted }}>Handed in</dt>
                    <dd>{selected.submitted}, {selected.late ? "flagged late" : "on time"}</dd>
                  </dl>

                  {selected.excerpt ? (
                    <blockquote className="mt-4 px-5 py-4" style={{ border: hair, borderRadius: "31px", fontSize: "15px", color: muted }}>
                      {selected.excerpt}
                    </blockquote>
                  ) : null}

                  {grades[selectedId] ? (
                    <div className="mt-5 flex items-center gap-4">
                      {stamp(grades[selectedId].marks)}
                      <p style={{ fontSize: "15px", color: muted }}>
                        {releasedAt ? "Released to " + selected.name.split(" ")[0] + " on 10 Dec." : "Recorded. Not visible to the student yet."}
                      </p>
                    </div>
                  ) : null}

                  <form onSubmit={saveGrade} className="mt-6 space-y-5" noValidate>
                    <div>
                      <Label htmlFor="marks-field" style={{ fontSize: "15px" }}>Marks out of {max}</Label>
                      <Input
                        id="marks-field"
                        inputMode="decimal"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                        aria-describedby={error ? "marks-error" : "marks-help"}
                        aria-invalid={error ? "true" : undefined}
                        className="mt-2"
                        style={{ borderRadius: "99px", minHeight: "48px", fontSize: "16px", fontVariantNumeric: "tabular-nums", border: error ? "1px solid " + ink : hair, backgroundColor: bg }}
                      />
                      {error ? (
                        <p id="marks-error" role="alert" className="mt-2 flex items-start gap-2" style={{ fontSize: "15px", color: ink, fontWeight: 500 }}>
                          <AlertCircle size={15} aria-hidden="true" /> {error}
                        </p>
                      ) : (
                        <p id="marks-help" className="mt-2" style={{ fontSize: "15px", color: muted }}>Whole or half marks, 0 to {max}.</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="feedback-field" style={{ fontSize: "15px" }}>Feedback for the student</Label>
                      <Textarea
                        id="feedback-field"
                        rows={4}
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="mt-2"
                        style={{ borderRadius: "31px", fontSize: "16px", border: hair, backgroundColor: bg }}
                      />
                      <p className="mt-2" style={{ fontSize: "15px", color: muted }}>Optional. Goes out with the marks when you release.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button type="submit" style={{ backgroundColor: ink, color: bg, borderRadius: "99px", minHeight: "48px", padding: "0 26px", fontSize: "16px", fontWeight: 600 }}>
                        Save marks
                      </Button>
                      <Button type="button" onClick={() => navigate("student-assignment")} style={{ backgroundColor: "transparent", color: fg, border: hair, borderRadius: "99px", minHeight: "48px", padding: "0 22px" }}>
                        <Download size={15} aria-hidden="true" /> Open the file
                      </Button>
                    </div>
                    {flash ? (
                      <p data-rise role="status" className="flex items-start gap-2" style={{ fontSize: "15px", color: ink, fontWeight: 500 }}>
                        <CheckCircle size={15} aria-hidden="true" /> {flash}
                      </p>
                    ) : null}
                  </form>
                </div>
              )}
            </section>
          </div>
        ) : null}

        {tab === "details" ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <section aria-labelledby="det-h" className="px-6 py-6" style={{ border: hair, borderRadius: "31px", backgroundColor: surface }}>
              <h2 id="det-h" style={h2}>Edit the assignment</h2>
              <p className="mt-2" style={{ fontSize: "16px", color: muted, maxWidth: "62ch" }}>
                Changes reach every enrolled student at once. Work already handed in stays exactly as it was.
              </p>
              <div className="mt-6">
                <DataForm
                  fields={[
                    { key: "title", label: "Assignment title", required: true },
                    { key: "instructions", label: "Instructions for students", type: "textarea", required: true },
                    { key: "due_date", label: "Due date and time, IST", required: true, placeholder: "12 Dec 2026, 23:59" },
                    { key: "max_marks", label: "Maximum marks", type: "number", required: true },
                    { key: "submission_type", label: "How students submit", type: "select", options: ["File upload", "Typed answer", "File upload or typed answer"] },
                    { key: "reminders_enabled", label: "Email a reminder 24 hours before the deadline", type: "switch" },
                  ]}
                  defaultValues={meta}
                  submitLabel="Save changes"
                  successMessage="Saved. Students see the updated brief now."
                  onSubmit={(values) => {
                    const moved = values.due_date !== meta.due_date;
                    setMeta({ ...meta, ...values });
                    setDetailNote(
                      moved
                        ? "Deadline moved to " + values.due_date + " IST. All " + SUBMISSIONS.length + " submissions were re-checked against it, and the resubmission window reopens until then."
                        : "Details updated at 14:36 IST. Existing submissions were left untouched."
                    );
                  }}
                />
              </div>
            </section>

            <aside className="space-y-4">
              <div className="px-6 py-6" style={{ border: hair, borderRadius: "31px", backgroundColor: surface }}>
                <h3 style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>Brief attached</h3>
                <p className="mt-3 flex items-center gap-2" style={{ fontSize: "16px" }}>
                  <FileText size={16} aria-hidden="true" /> week7-case-brief.pdf
                </p>
                <p className="mt-2" style={{ fontSize: "15px", color: muted, fontVariantNumeric: "tabular-nums" }}>
                  1.2 MB, uploaded 1 Dec 2026. Stored in Amazon S3, Mumbai.
                </p>
              </div>
              <div className="px-6 py-6" style={{ border: hair, borderRadius: "31px" }}>
                <h3 style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>Reminder emails</h3>
                <p className="mt-3" style={{ fontSize: "16px", color: muted }}>
                  {meta.reminders_enabled
                    ? "On. Anyone who has not handed in gets one email 24 hours before the deadline. Students who already submitted are skipped."
                    : "Off. No reminder goes out before the deadline."}
                </p>
              </div>
              {detailNote ? (
                <p data-rise role="status" className="flex items-start gap-2 px-6" style={{ fontSize: "15px", color: ink, fontWeight: 500 }}>
                  <CheckCircle size={15} aria-hidden="true" /> {detailNote}
                </p>
              ) : null}
            </aside>
          </div>
        ) : null}

        {tab === "missing" ? (
          <section aria-labelledby="miss-h" className="mt-6">
            <h2 id="miss-h" style={h2}>Still to hand in</h2>
            <p className="mt-2" style={{ fontSize: "16px", color: muted, maxWidth: "62ch" }}>
              {NOT_SUBMITTED.length} of {ROSTER_SIZE} enrolled students have nothing against this assignment. The deadline passed on {meta.due_date} IST.
            </p>
            <div className="mt-4" style={{ border: hair, borderRadius: "31px", padding: "16px", backgroundColor: surface }}>
              <DataList
                items={NOT_SUBMITTED}
                layout="rows"
                searchable
                state="ready"
                emptyText="Everyone on the roster has handed something in."
              />
            </div>
          </section>
        ) : null}

        <footer className="mt-12 pt-6" style={{ borderTop: hair }}>
          <p style={{ fontSize: "15px", color: muted, maxWidth: "70ch" }}>
            studentms keeps marks hidden until you release them, and stores every submission and attachment in Amazon S3 in Mumbai, India.
          </p>
        </footer>
      </div>
    </div>
  );
}
