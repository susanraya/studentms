// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Separator, Tabs, Stat } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Settings, Clock, Upload, AlertCircle } = Icons;

const STUDENT = { name: "Ananya Sridhar", greeting: "Ananya" };

const START_COURSES = [
  { id: "c-stat", name: "Statistics for Economics", instructor: "Prof. Meera Iyer" },
  { id: "c-rm", name: "Research Methods", instructor: "Dr. Arjun Pillai" },
  { id: "c-dev", name: "Development Economics", instructor: "Prof. Nikhil Rao" },
];

const START_ASSIGNMENTS = [
  {
    id: "a-401", course: "c-stat", title: "Problem set 4: regression diagnostics",
    status: "todo", due: "Thu 11 Dec, 6:00 pm", badge: "Due tomorrow", urgent: true,
    meta: "File upload, 20 marks", left: "1 day left",
  },
  {
    id: "a-402", course: "c-rm", title: "Field notes: interview transcript",
    status: "todo", due: "Fri 12 Dec, 11:00 pm", badge: "Due in 2 days", urgent: false,
    meta: "File upload, 15 marks", left: "2 days left",
  },
  {
    id: "a-403", course: "c-dev", title: "Reading response: Sen, chapter 3",
    status: "todo", due: "Mon 15 Dec, 9:00 am", badge: "Due in 5 days", urgent: false,
    meta: "Typed answer, 10 marks", left: "5 days left",
  },
  {
    id: "a-404", course: "c-stat", title: "Lab sheet 2: sampling distributions",
    status: "todo", due: "Mon 8 Dec, 6:00 pm", badge: "Overdue by 2 days", urgent: true,
    meta: "Typed answer, 10 marks. Late submissions still accepted", left: "Past due",
  },
  {
    id: "a-405", course: "c-rm", title: "Slide deck: household survey findings",
    status: "submitted", due: "Submitted Tue 9 Dec, 4:21 pm", badge: "Grading pending",
    meta: "survey-findings-ananya.pdf, 2.4 MB, on time",
  },
  {
    id: "a-406", course: "c-dev", title: "Short answer: sources of sampling bias",
    status: "submitted", due: "Submitted Sat 6 Dec, 11:42 pm", badge: "Marked late",
    meta: "Typed answer, 412 words, 1 hour 42 minutes after the deadline",
  },
  {
    id: "a-407", course: "c-stat", title: "Problem set 3: probability rules",
    status: "graded", due: "Marks released Fri 5 Dec", badge: "17 / 20",
    meta: "Feedback from Prof. Meera Iyer: clear working, check part (c)",
  },
  {
    id: "a-408", course: "c-rm", title: "Essay: ethics of fieldwork consent",
    status: "graded", due: "Marks released Wed 3 Dec", badge: "24 / 30",
    meta: "Feedback from Dr. Arjun Pillai: strong argument, thin citations",
  },
];

const JOIN_CODES = {
  "ECON-4412": {
    result: "ok",
    course: { id: "c-econ", name: "Econometrics I", instructor: "Prof. Rahul Bhatt" },
    assignment: {
      id: "a-409", course: "c-econ", title: "Course outline quiz", status: "todo",
      due: "Wed 17 Dec, 8:00 pm", badge: "Due in 7 days", urgent: false,
      meta: "Typed answer, 5 marks", left: "7 days left",
    },
  },
  "SOC-9087": { result: "revoked", message: "That code was turned off by the instructor. Ask them for the current one and try again." },
  "STAT-2291": { result: "enrolled", message: "You are already enrolled in Statistics for Economics. It is on your list below." },
};

const TABS = [
  { key: "todo", label: "To do" },
  { key: "submitted", label: "Submitted" },
  { key: "graded", label: "Graded" },
];

const EMPTY_COPY = {
  todo: "Nothing to do right now. New work from your courses lands here as soon as your instructor posts it.",
  submitted: "You have not handed anything in yet. Open a to-do item to upload a file or type your answer.",
  graded: "No marks released yet. Your instructor releases marks once the whole class has been graded.",
};

const CSS = `
.sms-focus:focus-visible{outline:2px solid var(--sms-accent);outline-offset:3px}
.sms-enter{animation:sms-in 450ms cubic-bezier(0.2,0.9,0.2,1.3) both}
@keyframes sms-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.sms-enter{animation:none}}
`;

export default function Screen() {
  const navigate = useNavigate();
  const hair = "color-mix(in srgb, " + brand.neutralColor + " 16%, transparent)";
  const surface = "color-mix(in srgb, " + brand.backgroundColor + " 86%, white)";
  const muted = "color-mix(in srgb, " + brand.neutralColor + " 72%, " + brand.backgroundColor + ")";

  const [tab, setTab] = React.useState("todo");
  const [view, setView] = React.useState("ready");
  const [courses, setCourses] = React.useState(START_COURSES);
  const [assignments, setAssignments] = React.useState(START_ASSIGNMENTS);
  const [courseFilter, setCourseFilter] = React.useState(null);
  const [joinError, setJoinError] = React.useState(null);
  const [joinNote, setJoinNote] = React.useState("");
  const [lastCode, setLastCode] = React.useState("");
  const [formKey, setFormKey] = React.useState(0);
  const [newIds, setNewIds] = React.useState([]);

  const courseName = (id) => (courses.find((c) => c.id === id) || {}).name || "Course";
  const courseTeacher = (id) => (courses.find((c) => c.id === id) || {}).instructor || "";

  const counts = {
    todo: assignments.filter((a) => a.status === "todo").length,
    submitted: assignments.filter((a) => a.status === "submitted").length,
    graded: assignments.filter((a) => a.status === "graded").length,
  };

  const visible = assignments.filter(
    (a) => a.status === tab && (!courseFilter || a.course === courseFilter)
  );
  const nextDue = assignments.filter((a) => a.status === "todo")[0];

  const handleJoin = (values) => {
    const raw = (values.join_code || "").trim();
    setLastCode(raw);
    const hit = JOIN_CODES[raw.toUpperCase()];
    if (!hit || hit.result !== "ok") {
      setJoinNote("");
      setJoinError(
        hit
          ? hit.message
          : "No course uses the code " + raw + ". Codes look like ECON-4412. Check it with your instructor."
      );
      setFormKey((k) => k + 1);
      return;
    }
    setJoinError(null);
    setJoinNote("You joined " + hit.course.name + ". Your first task is on the to-do list.");
    setCourses((prev) => [...prev, hit.course]);
    setAssignments((prev) => [...prev, hit.assignment]);
    setNewIds((prev) => [...prev, hit.course.id, hit.assignment.id]);
    setTab("todo");
    setCourseFilter(null);
  };

  const listItems = visible.map((a) => ({
    id: a.id,
    title: a.title,
    subtitle: courseName(a.course) + ", " + courseTeacher(a.course),
    meta: a.due + ". " + a.meta,
    badge: a.badge,
  }));

  const listState = view === "loading" ? "loading" : listItems.length === 0 ? "empty" : "ready";
  const emptyText = courseFilter
    ? "No " + (TABS.find((t) => t.key === tab) || {}).label.toLowerCase() + " work in " + courseName(courseFilter) + " right now."
    : EMPTY_COPY[tab];

  const cardStyle = { backgroundColor: surface, borderRadius: "31px", boxShadow: "inset 0 0 0 1.5px " + hair };

  return (
    <div
      className="min-h-full px-[14px] py-[28px] sm:px-[28px]"
      style={{
        fontFamily: brand.fontBody,
        color: brand.neutralColor,
        backgroundColor: brand.backgroundColor,
        fontSize: "16px",
        "--sms-accent": brand.accentColor,
      }}
    >
      <style>{CSS}</style>
      <div className="mx-auto w-full max-w-[1560px] space-y-[28px]">

        {/* Hero band */}
        <section className="grid gap-[21px] lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-[21px]">
            <div>
              <h1 className="leading-tight" style={{ fontFamily: brand.fontHeading, fontSize: "30px" }}>
                Hello {STUDENT.greeting}, here is your week
              </h1>
              <p className="mt-[7px] max-w-[62ch]" style={{ color: muted, fontSize: "15px" }}>
                Work from your {courses.length} courses, grouped by what is still to hand in, what is waiting on
                marks, and what has come back.
              </p>
            </div>

            <div
              className="grid grid-cols-2 gap-[14px] p-[14px] sm:grid-cols-3"
              style={{ ...cardStyle, fontVariantNumeric: "tabular-nums" }}
            >
              <Stat label="To do" value={String(counts.todo)} hint="2 due this week" />
              <Stat label="Waiting on marks" value={String(counts.submitted)} hint="1 flagged late" />
              <Stat label="Graded" value={String(counts.graded)} hint="41 of 50 marks so far" />
            </div>

            {view === "stale" && (
              <p
                className="flex items-center gap-[7px] px-[21px] py-[14px]"
                role="status"
                style={{ borderRadius: "99px", boxShadow: "inset 0 0 0 1.5px " + hair, fontSize: "15px", color: muted }}
              >
                <Clock size={16} aria-hidden="true" />
                Saved copy from 9:14 am. You are offline, so this refreshes when the connection returns.
              </p>
            )}

            {/* Focal point: the next thing due */}
            {nextDue ? (
              <div
                className="p-[28px] sm:p-[28px]"
                style={{
                  backgroundColor: brand.accentColor,
                  color: brand.backgroundColor,
                  borderRadius: "50px",
                  boxShadow: "rgba(0, 0, 0, 0.55) 0px 40px 70px -30px",
                }}
              >
                <h2 style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>Due next</h2>
                <div className="mt-[14px] flex flex-wrap items-end justify-between gap-[21px]">
                  <div className="min-w-[240px]">
                    <p className="font-medium" style={{ fontSize: "16px" }}>{nextDue.title}</p>
                    <p className="mt-[3px]" style={{ fontSize: "15px", opacity: 0.82 }}>
                      {courseName(nextDue.course)}, {courseTeacher(nextDue.course)}
                    </p>
                    <p className="mt-[7px]" style={{ fontSize: "15px", fontVariantNumeric: "tabular-nums" }}>
                      {nextDue.due} &nbsp;|&nbsp; {nextDue.left}
                    </p>
                  </div>
                  <Button
                    className="sms-focus transition-transform duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:-translate-y-[2px]"
                    style={{
                      backgroundColor: brand.backgroundColor,
                      color: brand.accentColor,
                      borderRadius: "99px",
                      minHeight: "44px",
                      paddingInline: "28px",
                      fontWeight: 600,
                    }}
                    onClick={() => navigate("student-assignment")}
                  >
                    <Upload size={16} aria-hidden="true" /> Open and submit
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-[28px]" style={cardStyle}>
                <h2 style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>Due next</h2>
                <p className="mt-[7px]" style={{ fontSize: "15px", color: muted }}>
                  Nothing is waiting on you. Anything your instructors post next will show here with its due date.
                </p>
              </div>
            )}
          </div>

          {/* Join a course */}
          <div className="p-[21px] sm:p-[28px]" style={cardStyle}>
            <h2 style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>Join a course</h2>
            <p className="mt-[3px] mb-[14px]" style={{ fontSize: "15px", color: muted }}>
              Enter the code your instructor shared. Codes look like ECON-4412.
            </p>
            <DataForm
              key={formKey}
              fields={[{ key: "join_code", label: "Join code", required: true, placeholder: "ECON-4412" }]}
              submitLabel="Join course"
              successMessage={joinNote}
              defaultValues={{ join_code: lastCode }}
              onSubmit={handleJoin}
            />
            {joinError && (
              <p
                role="alert"
                className="sms-enter mt-[14px] flex items-start gap-[7px] px-[21px] py-[14px]"
                style={{
                  borderRadius: "31px",
                  boxShadow: "inset 0 0 0 1.5px " + hair,
                  backgroundColor: "color-mix(in srgb, " + brand.accentColor + " 8%, transparent)",
                  fontSize: "15px",
                }}
              >
                <AlertCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" />
                <span>Not enrolled. {joinError}</span>
              </p>
            )}
          </div>
        </section>

        {/* Course filter: 3-column card grid */}
        <section aria-labelledby="courses-head">
          <div className="flex flex-wrap items-baseline justify-between gap-[7px]">
            <h2 id="courses-head" style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>
              My courses
            </h2>
            {courseFilter && (
              <Button
                variant="ghost"
                className="sms-focus"
                style={{ borderRadius: "99px", minHeight: "44px", fontSize: "15px" }}
                onClick={() => setCourseFilter(null)}
              >
                <X size={14} aria-hidden="true" /> Show all courses
              </Button>
            )}
          </div>
          <ul className="mt-[14px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => {
              const open = assignments.filter((a) => a.course === c.id && a.status === "todo").length;
              const on = courseFilter === c.id;
              return (
                <li key={c.id} className={newIds.includes(c.id) ? "sms-enter" : undefined}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setCourseFilter(on ? null : c.id)}
                    className="sms-focus w-full p-[21px] text-left transition-transform duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:-translate-y-[2px]"
                    style={{
                      borderRadius: "31px",
                      backgroundColor: on ? brand.primaryColor : surface,
                      color: on ? brand.backgroundColor : brand.neutralColor,
                      boxShadow: "inset 0 0 0 1.5px " + (on ? brand.primaryColor : hair),
                      minHeight: "44px",
                    }}
                  >
                    <span className="block font-medium" style={{ fontSize: "16px" }}>{c.name}</span>
                    <span className="mt-[3px] block" style={{ fontSize: "15px", opacity: on ? 0.82 : 1, color: on ? undefined : muted }}>
                      {c.instructor}
                    </span>
                    <span
                      className="mt-[7px] block"
                      style={{ fontSize: "15px", fontVariantNumeric: "tabular-nums", opacity: on ? 0.9 : 1, color: on ? undefined : muted }}
                    >
                      {open === 0 ? "Nothing to hand in" : open + (open === 1 ? " item to hand in" : " items to hand in")}
                      {on ? ". Filtering the list" : ""}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Work list */}
        <section aria-labelledby="work-head" className="p-[14px] sm:p-[28px]" style={cardStyle}>
          <div className="flex flex-wrap items-baseline justify-between gap-[7px]">
            <h2 id="work-head" style={{ fontFamily: brand.fontHeading, fontSize: "27px" }}>
              {courseFilter ? courseName(courseFilter) : "All my work"}
            </h2>
            <p style={{ fontSize: "15px", color: muted }}>Open an item to submit, resubmit or read feedback.</p>
          </div>

          <div className="mt-[14px]">
            <Tabs
              tabs={TABS.map((t) => ({ key: t.key, label: t.label + " (" + counts[t.key] + ")" }))}
              active={tab}
              onChange={setTab}
            />
          </div>

          <div className="mt-[21px]">
            {view === "error" ? (
              <div
                role="alert"
                className="flex flex-wrap items-center gap-[14px] p-[21px]"
                style={{ borderRadius: "31px", boxShadow: "inset 0 0 0 1.5px " + hair }}
              >
                <AlertCircle size={18} aria-hidden="true" />
                <p style={{ fontSize: "15px" }} className="min-w-[240px] flex-1">
                  Your course list did not load. Everything you have submitted is still saved. This often clears on a
                  weak connection.
                </p>
                <Button
                  className="sms-focus"
                  style={{ backgroundColor: brand.primaryColor, color: brand.backgroundColor, borderRadius: "99px", minHeight: "44px", paddingInline: "21px" }}
                  onClick={() => setView("ready")}
                >
                  Try again
                </Button>
              </div>
            ) : (
              <DataList
                items={listItems}
                layout="rows"
                searchable
                state={listState}
                emptyText={emptyText}
                actions={[{ key: "open", label: tab === "graded" ? "View feedback" : "Open" }]}
                onAction={() => navigate("student-assignment")}
                onItemClick={() => navigate("student-assignment")}
              />
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-[7px]">
          <Separator />
          <div className="mt-[21px] flex flex-wrap items-center justify-between gap-[14px]">
            <p className="max-w-[62ch]" style={{ fontSize: "15px", color: muted }}>
              Only you and the instructor of each course can see your submissions, marks and feedback. studentms keeps
              your files in India.
            </p>
            <div className="flex flex-wrap items-center gap-[7px]">
              <Button
                variant="ghost"
                className="sms-focus"
                style={{ borderRadius: "99px", minHeight: "44px", fontSize: "15px" }}
                onClick={() => navigate("account")}
              >
                <Settings size={14} aria-hidden="true" /> Privacy and data choices
              </Button>
            </div>
          </div>
          <div className="mt-[21px] flex flex-wrap items-center gap-[7px]" style={{ fontSize: "15px", color: muted }}>
            <span id="preview-label">Preview this screen:</span>
            <div role="group" aria-labelledby="preview-label" className="flex flex-wrap gap-[7px]">
              {[
                { key: "ready", label: "Loaded" },
                { key: "loading", label: "Loading" },
                { key: "stale", label: "Offline copy" },
                { key: "error", label: "Did not load" },
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  aria-pressed={view === s.key}
                  onClick={() => setView(s.key)}
                  className="sms-focus px-[14px] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.9,0.2,1.3)]"
                  style={{
                    borderRadius: "99px",
                    minHeight: "44px",
                    fontSize: "15px",
                    backgroundColor: view === s.key ? brand.primaryColor : "transparent",
                    color: view === s.key ? brand.backgroundColor : brand.neutralColor,
                    boxShadow: "inset 0 0 0 1.5px " + (view === s.key ? brand.primaryColor : hair),
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
