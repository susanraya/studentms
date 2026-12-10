// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable, DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Avatar, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Check, X, Clock, Trash, AlertCircle, CheckCircle } = Icons;

const COURSES_SEED = [
  { id: "c-soc204", name: "Media Ethics (SOC 204)", code: "MEDI-4F2K", codeActive: true, students: 32, assignments: 6, created: "Opened 4 Aug 2026" },
  { id: "c-jrn180", name: "Data Journalism (JRN 180)", code: "DATA-9QT7", codeActive: true, students: 27, assignments: 4, created: "Opened 11 Aug 2026" },
  { id: "c-soc311", name: "Research Methods (SOC 311)", code: "RESM-2BX5", codeActive: false, students: 15, assignments: 3, created: "Opened 2 Sep 2026" },
  { id: "c-jrn402", name: "Podcast Studio (JRN 402)", code: "PODC-7LM3", codeActive: true, students: 0, assignments: 0, created: "Opened 1 Dec 2026" },
];

const ROSTER_SEED = {
  "c-soc204": [
    { id: "s-01", name: "Ananya Iyer", email: "ananya.iyer@student.ac.in", status: "Enrolled", since: "Joined 7 Aug 2026" },
    { id: "s-02", name: "Rohit Deshmukh", email: "rohit.deshmukh@student.ac.in", status: "Enrolled", since: "Joined 7 Aug 2026" },
    { id: "s-03", name: "Fatima Qureshi", email: "fatima.qureshi@student.ac.in", status: "Invited", since: "Invited 2 Dec 2026" },
    { id: "s-04", name: "Vikram Nair", email: "vikram.nair@student.ac.in", status: "Enrolled", since: "Joined 9 Aug 2026" },
    { id: "s-05", name: "Meera Krishnan", email: "meera.krishnan@student.ac.in", status: "Removed", since: "Removed 21 Nov 2026" },
    { id: "s-06", name: "Dev Sharma", email: "dev.sharma@student.ac.in", status: "Enrolled", since: "Joined 12 Aug 2026" },
  ],
  "c-jrn180": [
    { id: "s-07", name: "Sana Kulkarni", email: "sana.kulkarni@student.ac.in", status: "Enrolled", since: "Joined 12 Aug 2026" },
    { id: "s-08", name: "Arjun Pillai", email: "arjun.pillai@student.ac.in", status: "Enrolled", since: "Joined 14 Aug 2026" },
    { id: "s-09", name: "Nikhil Barua", email: "nikhil.barua@student.ac.in", status: "Invited", since: "Invited 28 Nov 2026" },
  ],
  "c-soc311": [
    { id: "s-10", name: "Priyanka Rao", email: "priyanka.rao@student.ac.in", status: "Enrolled", since: "Joined 3 Sep 2026" },
    { id: "s-11", name: "Imran Shaikh", email: "imran.shaikh@student.ac.in", status: "Enrolled", since: "Joined 3 Sep 2026" },
  ],
  "c-jrn402": [],
};

const ASSIGNMENT_COLUMNS = [
  { key: "title", label: "Assignment" },
  { key: "course", label: "Course" },
  { key: "due", label: "Due" },
  { key: "received", label: "Received" },
  { key: "ungraded", label: "Ungraded" },
  { key: "late", label: "Late" },
  { key: "status", label: "Status" },
];

const ASSIGNMENT_ROWS = [
  { id: "a-1104", title: "Field notes: week 11", course: "Media Ethics", due: "12 Dec 2026", received: "24 / 32", ungraded: "9", late: "2", status: "Open" },
  { id: "a-1103", title: "Source verification case study", course: "Data Journalism", due: "8 Dec 2026", received: "27 / 27", ungraded: "12", late: "3", status: "Grading" },
  { id: "a-1101", title: "Interview transcript and consent form", course: "Research Methods", due: "5 Dec 2026", received: "13 / 15", ungraded: "0", late: "1", status: "Released" },
  { id: "a-1105", title: "Dataset cleaning log", course: "Data Journalism", due: "15 Dec 2026", received: "8 / 27", ungraded: "8", late: "0", status: "Open" },
  { id: "a-1099", title: "Ethics of anonymous sources, 800 words", course: "Media Ethics", due: "2 Dec 2026", received: "31 / 32", ungraded: "4", late: "4", status: "Grading" },
  { id: "a-1106", title: "Survey design draft", course: "Research Methods", due: "19 Dec 2026", received: "0 / 15", ungraded: "0", late: "0", status: "Open" },
  { id: "a-1092", title: "Photo essay: Mumbai local", course: "Media Ethics", due: "27 Nov 2026", received: "32 / 32", ungraded: "0", late: "5", status: "Released" },
  { id: "a-1107", title: "Final audio package brief", course: "Podcast Studio", due: "6 Jan 2027", received: "0 / 0", ungraded: "0", late: "0", status: "Draft" },
];

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCode(name) {
  const stem = (name || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4).padEnd(4, "X");
  let tail = "";
  for (let i = 0; i < 4; i += 1) tail += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return stem + "-" + tail;
}

function Surface(props) {
  const { children, className = "", ...rest } = props;
  return (
    <div
      className={className}
      style={{
        backgroundColor: "rgba(255,255,255,0.55)",
        boxShadow: "inset 0 0 0 1px rgba(36,36,38,0.16)",
        borderRadius: 31,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

function StatusWord({ status }) {
  const Icon = status === "Enrolled" ? Check : status === "Invited" ? Clock : X;
  return (
    <span className="inline-flex items-center gap-[4px] text-[15px]" style={{ color: brand.neutralColor }}>
      <Icon size={14} aria-hidden="true" />
      {status}
    </span>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [state, setState] = React.useState("ready");
  const [courses, setCourses] = React.useState(COURSES_SEED);
  const [rosters, setRosters] = React.useState(ROSTER_SEED);
  const [openCourse, setOpenCourse] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const [confirmId, setConfirmId] = React.useState(null);

  const fg = brand.primaryColor;
  const muted = "rgba(36,36,38,0.72)";
  const accent = brand.accentColor;
  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const course = courses.find((c) => c.id === openCourse) || null;
  const roster = course ? rosters[course.id] || [] : [];
  const enrolledTotal = courses.reduce((n, c) => n + c.students, 0);

  const items = courses.map((c) => ({
    id: c.id,
    title: c.name,
    subtitle: c.codeActive ? "Join code " + c.code : "Join code revoked, nobody can enrol",
    meta: c.students + " students, " + c.assignments + " assignments. " + c.created,
    badge: c.codeActive ? "Code active" : "Code revoked",
  }));

  function announce(text) {
    setNotice(text);
  }

  function handleAction(key, item) {
    const target = courses.find((c) => c.id === item.id);
    if (!target) return;
    if (key === "roster") {
      setOpenCourse(target.id);
      setConfirmId(null);
      return;
    }
    if (key === "regenerate") {
      const next = makeCode(target.name);
      setCourses((list) => list.map((c) => (c.id === target.id ? { ...c, code: next, codeActive: true } : c)));
      announce("New join code " + next + " for " + target.name + ". The old code no longer works.");
      return;
    }
    if (key === "revoke") {
      if (!target.codeActive) {
        announce(target.name + " already has a revoked code. Issue a new one to let students enrol.");
        return;
      }
      setCourses((list) => list.map((c) => (c.id === target.id ? { ...c, codeActive: false } : c)));
      announce("Join code for " + target.name + " is revoked. Students on the roster keep their access.");
    }
  }

  function createCourse(values) {
    const name = (values.name || "").trim() || "Untitled course";
    const code = makeCode(name);
    const id = "c-" + code.toLowerCase();
    setCourses((list) => [{ id, name, code, codeActive: values.share !== false, students: 0, assignments: 0, created: "Opened 10 Dec 2026" }, ...list]);
    setRosters((r) => ({ ...r, [id]: [] }));
    setCreating(false);
    setOpenCourse(id);
    announce(name + " is created. Share join code " + code + " with your class.");
  }

  function addStudent(values) {
    if (!course) return;
    const entry = {
      id: "s-" + Math.random().toString(36).slice(2, 7),
      name: (values.full_name || "").trim(),
      email: (values.email || "").trim(),
      status: "Invited",
      since: "Invited 10 Dec 2026",
    };
    setRosters((r) => ({ ...r, [course.id]: [entry, ...(r[course.id] || [])] }));
    announce(entry.name + " is invited to " + course.name + " by email.");
  }

  function removeStudent(student) {
    if (!course) return;
    setRosters((r) => ({
      ...r,
      [course.id]: (r[course.id] || []).map((s) => (s.id === student.id ? { ...s, status: "Removed", since: "Removed 10 Dec 2026" } : s)),
    }));
    setConfirmId(null);
    announce(student.name + " no longer sees this course. Their submitted work stays in your grading records.");
  }

  return (
    <div className="w-full px-[14px] py-[28px] sm:px-[28px]" style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes smsRise { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: none; } }
        .sms-rise { animation: smsRise 450ms cubic-bezier(0.2,0.9,0.2,1.3) both; }
        @media (prefers-reduced-motion: reduce) { .sms-rise { animation: none; } }
      `}</style>

      <div className="mx-auto w-full" style={{ maxWidth: 1560 }}>
        {/* Hero band */}
        <header className="flex flex-col gap-[21px] pb-[28px] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
              Instructor dashboard
            </h1>
            <svg viewBox="0 0 220 8" width="220" height="8" aria-hidden="true" className="mt-[2px] block max-w-full">
              <path d="M2 6 C 50 1, 96 7, 148 3 S 206 2, 218 5" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p className="mt-[14px] max-w-[62ch] text-[16px] leading-[1.55]" style={{ color: muted }}>
              Four courses running this term, taught by Susan Raya. Everything waiting on you is below, newest work first.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[14px]">
            <Button
              onClick={() => { setCreating((v) => !v); setNotice(""); }}
              aria-expanded={creating}
              className={"min-h-[44px] px-[21px] text-[16px] " + focus}
              style={{ backgroundColor: accent, color: brand.backgroundColor, borderRadius: 99, outlineColor: accent }}
            >
              <Plus size={16} aria-hidden="true" /> Create course
            </Button>
            <button
              type="button"
              onClick={() => navigate("student-dashboard")}
              className={"min-h-[44px] rounded-full px-[14px] text-[16px] underline underline-offset-4 " + focus}
              style={{ color: muted, outlineColor: accent }}
            >
              See what students see
            </button>
          </div>
        </header>

        {state === "stale" ? (
          <Surface className="mb-[21px] flex flex-wrap items-center gap-[14px] px-[21px] py-[14px] sms-rise">
            <Clock size={16} aria-hidden="true" />
            <p className="text-[15px]" style={{ color: muted }}>
              You are offline. These counts were saved at 7:42 am today and may have moved since.
            </p>
            <Button variant="secondary" className={"ml-auto min-h-[44px] " + focus} style={{ borderRadius: 99, outlineColor: accent }} onClick={() => setState("ready")}>
              Load fresh counts
            </Button>
          </Surface>
        ) : null}

        {notice ? (
          <Surface className="mb-[21px] flex items-start gap-[14px] px-[21px] py-[14px] sms-rise" role="status" aria-live="polite">
            <CheckCircle size={16} aria-hidden="true" className="mt-[3px] shrink-0" />
            <p className="text-[16px] leading-[1.5]">{notice}</p>
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss this message" className={"ml-auto min-h-[44px] min-w-[44px] rounded-full " + focus} style={{ outlineColor: accent }}>
              <X size={16} aria-hidden="true" className="mx-auto" />
            </button>
          </Surface>
        ) : (
          <p className="sr-only" role="status" aria-live="polite" />
        )}

        {state === "loading" ? (
          <div aria-busy="true" className="space-y-[21px]">
            <p className="text-[15px]" style={{ color: muted }}>Counting submissions across your courses…</p>
            <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => <div key={i} className="h-[104px] animate-pulse" style={{ backgroundColor: "rgba(36,36,38,0.08)", borderRadius: 31 }} />)}
            </div>
            <div className="grid gap-[14px] lg:grid-cols-3">
              {[0, 1, 2].map((i) => <div key={i} className="h-[148px] animate-pulse" style={{ backgroundColor: "rgba(36,36,38,0.08)", borderRadius: 31 }} />)}
            </div>
            <div className="h-[280px] animate-pulse" style={{ backgroundColor: "rgba(36,36,38,0.06)", borderRadius: 31 }} />
          </div>
        ) : state === "error" ? (
          <Surface className="px-[28px] py-[28px]">
            <h2 className="text-[27px]" style={{ fontFamily: brand.fontHeading }}>The submission counts did not arrive</h2>
            <p className="mt-[7px] max-w-[60ch] text-[16px] leading-[1.55]" style={{ color: muted }}>
              The grading service in Mumbai timed out after 30 seconds. Your courses and roster are safe. Nothing you typed has been lost.
            </p>
            <div className="mt-[21px] flex flex-wrap gap-[14px]">
              <Button onClick={() => setState("ready")} className={"min-h-[44px] px-[21px] " + focus} style={{ backgroundColor: accent, color: brand.backgroundColor, borderRadius: 99, outlineColor: accent }}>
                <AlertCircle size={16} aria-hidden="true" /> Try the counts again
              </Button>
              <Button variant="secondary" className={"min-h-[44px] " + focus} style={{ borderRadius: 99, outlineColor: accent }} onClick={() => setState("stale")}>
                Use the saved copy
              </Button>
            </div>
          </Surface>
        ) : (
          <>
            <section aria-labelledby="week-h" className="pb-[28px]">
              <h2 id="week-h" className="sr-only">This week at a glance</h2>
              <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4" style={{ fontVariantNumeric: "tabular-nums" }}>
                <Stat label="Waiting to be graded" value="33" hint="across 4 courses" />
                <Stat label="Flagged late" value="15" hint="since 27 Nov" />
                <Stat label="Students enrolled" value={String(enrolledTotal)} hint="2 invites not accepted" />
                <Stat label="Due in the next 7 days" value="2" hint="Field notes, Dataset log" />
              </div>
            </section>

            {creating ? (
              <Surface className="mb-[28px] px-[21px] py-[21px] sms-rise sm:px-[28px]" aria-labelledby="create-h">
                <div className="flex items-start justify-between gap-[14px]">
                  <div>
                    <h2 id="create-h" className="text-[27px]" style={{ fontFamily: brand.fontHeading }}>Create a course</h2>
                    <p className="mt-[3px] text-[15px]" style={{ color: muted }}>A join code is generated for you. Share it, and students enrol themselves.</p>
                  </div>
                  <button type="button" onClick={() => setCreating(false)} aria-label="Close the create course form" className={"min-h-[44px] min-w-[44px] rounded-full " + focus} style={{ outlineColor: accent }}>
                    <X size={16} aria-hidden="true" className="mx-auto" />
                  </button>
                </div>
                <div className="mt-[21px] max-w-[560px]">
                  <DataForm
                    fields={[
                      { key: "name", label: "Course name", required: true, placeholder: "Media Ethics (SOC 204)" },
                      { key: "share", label: "Let students enrol with the code straight away", type: "switch" },
                    ]}
                    defaultValues={{ share: true }}
                    submitLabel="Create course and generate code"
                    successMessage="Course created."
                    onSubmit={createCourse}
                  />
                </div>
              </Surface>
            ) : null}

            <section aria-labelledby="courses-h" className="pb-[28px]">
              <div className="flex flex-wrap items-baseline justify-between gap-[7px] pb-[14px]">
                <h2 id="courses-h" className="text-[27px]" style={{ fontFamily: brand.fontHeading }}>Your courses</h2>
                <p className="text-[15px]" style={{ color: muted }}>Open a roster to add or remove students by email.</p>
              </div>
              {courses.length === 0 ? (
                <Empty
                  title="No courses yet"
                  description="Create your first course, then share the join code with your class. Students enrol themselves and their assignments appear here."
                  action={
                    <Button onClick={() => setCreating(true)} className={"min-h-[44px] px-[21px] " + focus} style={{ backgroundColor: accent, color: brand.backgroundColor, borderRadius: 99, outlineColor: accent }}>
                      <Plus size={16} aria-hidden="true" /> Create course
                    </Button>
                  }
                />
              ) : (
                <DataList
                  items={items}
                  layout="cards"
                  searchable
                  emptyText="No course matches that name. Try the course code instead."
                  actions={[
                    { key: "roster", label: "Roster" },
                    { key: "regenerate", label: "New code" },
                    { key: "revoke", label: "Revoke" },
                  ]}
                  onAction={handleAction}
                  onItemClick={(item) => { setOpenCourse(item.id); setConfirmId(null); }}
                />
              )}
            </section>

            {course ? (
              <Surface className="mb-[28px] px-[21px] py-[21px] sms-rise sm:px-[28px]" aria-labelledby="roster-h">
                <div className="flex flex-wrap items-start justify-between gap-[14px]">
                  <div>
                    <h2 id="roster-h" className="text-[27px]" style={{ fontFamily: brand.fontHeading }}>Roster: {course.name}</h2>
                    <p className="mt-[3px] text-[15px]" style={{ color: muted }}>{roster.filter((s) => s.status === "Enrolled").length} enrolled, {roster.filter((s) => s.status === "Invited").length} invited</p>
                  </div>
                  <button type="button" onClick={() => setOpenCourse(null)} aria-label="Close the roster panel" className={"min-h-[44px] min-w-[44px] rounded-full " + focus} style={{ outlineColor: accent }}>
                    <X size={16} aria-hidden="true" className="mx-auto" />
                  </button>
                </div>

                <div className="mt-[21px] flex flex-wrap items-center gap-[14px]">
                  <div
                    className="flex min-h-[44px] items-center gap-[14px] px-[21px] py-[7px]"
                    style={{ border: "1px dashed rgba(36,36,38,0.45)", borderRadius: 99 }}
                  >
                    <span className="text-[15px]" style={{ color: muted }}>Join code</span>
                    <span className="text-[16px] tracking-[0.22em]" style={{ fontVariantNumeric: "tabular-nums", color: course.codeActive ? fg : muted, textDecoration: course.codeActive ? "none" : "line-through" }}>
                      {course.code}
                    </span>
                    <span className="inline-flex items-center gap-[4px] text-[15px]" style={{ color: muted }}>
                      {course.codeActive ? <Check size={14} aria-hidden="true" /> : <X size={14} aria-hidden="true" />}
                      {course.codeActive ? "Active" : "Revoked"}
                    </span>
                  </div>
                  <Button variant="secondary" className={"min-h-[44px] " + focus} style={{ borderRadius: 99, outlineColor: accent }} onClick={() => handleAction("regenerate", course)}>
                    Issue a new code
                  </Button>
                  <Button variant="secondary" className={"min-h-[44px] " + focus} style={{ borderRadius: 99, outlineColor: accent }} onClick={() => handleAction("revoke", course)}>
                    Revoke this code
                  </Button>
                </div>

                <div className="mt-[28px] grid gap-[28px] lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
                  <div>
                    <h3 className="text-[16px] font-semibold">Add a student by email</h3>
                    <p className="mt-[3px] text-[15px] leading-[1.5]" style={{ color: muted }}>They get an email invite and appear on the roster right away.</p>
                    <div className="mt-[14px]">
                      <DataForm
                        fields={[
                          { key: "full_name", label: "Full name", required: true, placeholder: "Kavya Menon" },
                          { key: "email", label: "Email address", type: "email", required: true, placeholder: "kavya.menon@student.ac.in" },
                        ]}
                        submitLabel="Add to roster"
                        successMessage="Invite sent."
                        onSubmit={addStudent}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-semibold">Enrolled students</h3>
                    {roster.length === 0 ? (
                      <div className="mt-[14px]">
                        <Empty
                          title="Nobody has joined yet"
                          description={"Share the code " + course.code + " in class, or add a student by email on the left."}
                        />
                      </div>
                    ) : (
                      <ul className="mt-[14px]">
                        {roster.slice(0, 8).map((s, i) => (
                          <li key={s.id} className="sms-rise py-[14px]" style={{ borderTop: i === 0 ? "none" : "1px solid rgba(36,36,38,0.14)" }}>
                            <div className="flex flex-wrap items-center gap-[14px]">
                              <Avatar name={s.name} />
                              <div className="min-w-0 flex-1">
                                <p className="text-[16px]" style={{ opacity: s.status === "Removed" ? 0.6 : 1 }}>{s.name}</p>
                                <p className="truncate text-[15px]" style={{ color: muted }}>{s.email}</p>
                              </div>
                              <div className="flex w-[150px] flex-col gap-[2px]">
                                <StatusWord status={s.status} />
                                <span className="text-[15px]" style={{ color: muted }}>{s.since}</span>
                              </div>
                              {s.status === "Removed" ? (
                                <span className="text-[15px]" style={{ color: muted }}>Work kept for records</span>
                              ) : (
                                <Button
                                  variant="secondary"
                                  className={"min-h-[44px] " + focus}
                                  style={{ borderRadius: 99, outlineColor: accent }}
                                  onClick={() => setConfirmId(s.id)}
                                >
                                  <Trash size={14} aria-hidden="true" /> Remove
                                </Button>
                              )}
                            </div>
                            {confirmId === s.id ? (
                              <div className="sms-rise mt-[14px] px-[21px] py-[14px]" style={{ backgroundColor: "rgba(0,30,54,0.06)", borderRadius: 31 }}>
                                <p className="text-[16px] leading-[1.5]">
                                  Remove {s.name} from {course.name}? They lose access to this course's assignments. Work they already submitted stays with you for grading records.
                                </p>
                                <div className="mt-[14px] flex flex-wrap gap-[14px]">
                                  <Button className={"min-h-[44px] px-[21px] " + focus} style={{ backgroundColor: accent, color: brand.backgroundColor, borderRadius: 99, outlineColor: accent }} onClick={() => removeStudent(s)}>
                                    Remove student
                                  </Button>
                                  <Button variant="secondary" className={"min-h-[44px] " + focus} style={{ borderRadius: 99, outlineColor: accent }} onClick={() => setConfirmId(null)}>
                                    Keep on roster
                                  </Button>
                                </div>
                              </div>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Surface>
            ) : null}

            <section aria-labelledby="work-h" className="pb-[28px]">
              <div className="flex flex-wrap items-baseline justify-between gap-[7px] pb-[14px]">
                <h2 id="work-h" className="text-[27px]" style={{ fontFamily: brand.fontHeading }}>Assignments and incoming work</h2>
                <p className="text-[15px]" style={{ color: muted }}>Open a row to grade submissions and see who has not submitted.</p>
              </div>
              <div style={{ fontVariantNumeric: "tabular-nums" }}>
                <DataTable
                  columns={ASSIGNMENT_COLUMNS}
                  rows={ASSIGNMENT_ROWS}
                  searchKeys={["title", "course"]}
                  filterKey="status"
                  pageSize={8}
                  emptyText="No assignment matches that search. Clear the filter to see all eight."
                  onRowClick={(row) => navigate("assignment")}
                />
              </div>
            </section>
          </>
        )}

        <footer className="mt-[28px] pt-[21px]" style={{ borderTop: "1px solid rgba(36,36,38,0.14)" }}>
          <div className="flex flex-wrap items-center justify-between gap-[14px]">
            <p className="max-w-[60ch] text-[15px] leading-[1.5]" style={{ color: muted }}>
              studentms keeps rosters, submissions and grades on servers in India. Consent records and deletion requests live in{" "}
              <button type="button" onClick={() => navigate("account")} className={"rounded-full underline underline-offset-4 " + focus} style={{ color: fg, outlineColor: accent }}>
                Account and privacy
              </button>
              .
            </p>
            <div className="flex flex-wrap items-center gap-[7px]">
              <span className="text-[15px]" style={{ color: muted }}>Preview this screen as:</span>
              {["ready", "loading", "stale", "error"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setState(s)}
                  aria-pressed={state === s}
                  className={"min-h-[44px] px-[14px] text-[15px] " + focus}
                  style={{
                    borderRadius: 99,
                    outlineColor: accent,
                    backgroundColor: state === s ? accent : "transparent",
                    color: state === s ? brand.backgroundColor : muted,
                    boxShadow: state === s ? "none" : "inset 0 0 0 1px rgba(36,36,38,0.16)",
                  }}
                >
                  {s === "ready" ? "Live" : s === "loading" ? "Loading" : s === "stale" ? "Offline" : "Service down"}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
