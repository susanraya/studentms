// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Select, Avatar, Separator, Tabs, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { FileText, Calendar, Clock, Download, Upload, ArrowLeft, AlertCircle, CheckCircle } = Icons;

// Assignment & submission (student view) - studentms
// Stories: US-013 file upload, US-014 typed answer, US-015 late flagging,
// US-016 replace until deadline, US-019 released marks + feedback, US-024 small screens.

const FG = brand.primaryColor;
const MUTED = "rgba(36,36,38,0.68)";
const HAIR = "rgba(36,36,38,0.16)";
const SURFACE = "rgba(255,255,255,0.62)";
const SURFACE_2 = "rgba(255,255,255,0.38)";
const RING = "inset 0 0 0 1.5px rgba(58,58,63,0.22)";
const RING_STRONG = "inset 0 0 0 1.51px rgb(58,58,63), rgba(0,0,0,0.45) 0px 40px 70px -30px";
const EASE = "450ms cubic-bezier(0.2, 0.9, 0.2, 1.3)";

const COURSE = "BBA 304 Consumer Behaviour";
const INSTRUCTOR = "Prof. Meera Iyer";
const TITLE = "Field study: how three Pune households choose a detergent";
const INSTRUCTIONS =
  "Interview three households in different neighbourhoods. For each one, record the brand they bought last, what they paid, and the reason they give for the choice. Then write 500 to 800 words comparing the three, and name the one factor that explains the difference best. Upload a PDF or type your answer here, whichever is easier on your connection.";

const ALLOWED = ["pdf", "docx", "pptx", "png", "jpg", "jpeg"];
const MAX_MB = 15;

const START_VERSIONS = [
  { id: "v2", title: "ananya-field-study-v2.pdf", subtitle: "Version 2, submitted 10 Dec 2026 at 09:14", meta: "1.8 MB PDF", badge: "Current, on time" },
  { id: "v1", title: "Typed answer, 640 words", subtitle: "Version 1, submitted 08 Dec 2026 at 22:05", meta: "Typed in app", badge: "Replaced" },
];
const LATE_VERSION = { id: "v3l", title: "ananya-field-study-final.pdf", subtitle: "Version 3, submitted 13 Dec 2026 at 00:12", meta: "2.1 MB PDF", badge: "Late by 13 minutes" };
const GRADED_VERSION = { id: "v3g", title: "ananya-field-study-final.pdf", subtitle: "Version 3, submitted 12 Dec 2026 at 23:41", meta: "2.1 MB PDF", badge: "Graded, on time" };

const STAGES = [
  { value: "open", label: "Open, before the deadline" },
  { value: "offline", label: "Saved offline" },
  { value: "closed", label: "Deadline passed" },
  { value: "graded", label: "Marks released" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Could not load" },
];

const ANSWER_FIELDS = [
  {
    key: "text_answer",
    label: "Your answer",
    type: "textarea",
    required: true,
    placeholder: "Household 1, Kothrud: bought Surf Excel 1 kg at Rs 215 because...",
  },
];

function Panel({ children, className = "", strong = false, radius = 31 }) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: strong ? SURFACE : SURFACE_2,
        borderRadius: radius,
        boxShadow: strong ? RING_STRONG : RING,
      }}
    >
      {children}
    </div>
  );
}

function Chip({ children, tone = "quiet" }) {
  const accent = tone === "accent";
  return (
    <span
      className="inline-flex items-center gap-[7px] px-[14px] py-[7px] text-[15px]"
      style={{
        borderRadius: 99,
        backgroundColor: accent ? brand.accentColor : "transparent",
        color: accent ? brand.backgroundColor : FG,
        boxShadow: accent ? "none" : RING,
      }}
    >
      {children}
    </span>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [stage, setStage] = React.useState("open");
  const [method, setMethod] = React.useState("file");
  const [file, setFile] = React.useState(null);
  const [fileError, setFileError] = React.useState("");
  const [versions, setVersions] = React.useState(START_VERSIONS);
  const [confirm, setConfirm] = React.useState("");
  const [note, setNote] = React.useState("");

  const closed = stage === "closed" || stage === "graded";
  const shown = stage === "closed" ? [LATE_VERSION, ...versions] : stage === "graded" ? [GRADED_VERSION, ...versions] : versions;

  const css = `
    .sms-f:focus-visible{outline:2px solid ${brand.accentColor};outline-offset:3px}
    @keyframes sms-rise{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
    .sms-rise{animation:sms-rise ${EASE}}
    .sms-press{transition:transform ${EASE}, opacity ${EASE}}
    .sms-press:active{transform:translateY(1px)}
    @media (prefers-reduced-motion: reduce){.sms-rise{animation:none}.sms-press{transition:none}}
  `;

  function record(title, meta) {
    const n = versions.length + 1;
    const t = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
    const item = { id: "new" + n, title, subtitle: "Version " + n + ", submitted today at " + t, meta, badge: "Current, on time" };
    setVersions([item, ...versions.map((v) => (v.badge === "Current, on time" ? { ...v, badge: "Replaced" } : v))]);
    setConfirm("Version " + n + " is in at " + t + ". It replaces version " + (n - 1) + " and is the one " + INSTRUCTOR + " will grade.");
  }

  function onPick(e) {
    const f = e.target.files && e.target.files[0];
    setConfirm("");
    if (!f) { setFile(null); setFileError(""); return; }
    const ext = (f.name.split(".").pop() || "").toLowerCase();
    if (ALLOWED.indexOf(ext) === -1) {
      setFile(null);
      setFileError("studentms takes PDF, DOCX, PPTX, PNG and JPG. " + f.name + " is a ." + ext + " file, so nothing was submitted.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setFile(null);
      setFileError("That file is " + (f.size / 1048576).toFixed(1) + " MB. The limit is " + MAX_MB + " MB, so nothing was submitted. Try exporting the PDF at a smaller size.");
      return;
    }
    setFileError("");
    setFile({ name: f.name, size: (f.size / 1048576).toFixed(1) + " MB " + ext.toUpperCase() });
  }

  function submitFile() {
    if (!file) { setFileError("Choose a file first, then submit."); return; }
    record(file.name, file.size);
    setFile(null);
  }

  const label9 = { color: MUTED, fontSize: 15 };

  return (
    <div
      className="mx-auto w-full max-w-[1560px] px-[21px] py-[28px]"
      style={{ fontFamily: brand.fontBody, color: FG, backgroundColor: brand.backgroundColor, fontSize: 16 }}
    >
      <style>{css}</style>

      <Button
        variant="ghost"
        className="sms-f sms-press mb-[21px] min-h-[44px] px-[14px] text-[15px]"
        style={{ borderRadius: 99, color: FG }}
        onClick={() => navigate("student-dashboard")}
      >
        <ArrowLeft size={15} aria-hidden="true" /> Back to my work
      </Button>

      {stage === "loading" ? (
        <div aria-busy="true" className="space-y-[21px]">
          <span className="sr-only">Loading the assignment</span>
          <Panel strong className="h-[196px] animate-pulse" />
          <div className="grid gap-[21px] lg:grid-cols-3">
            <Panel className="h-[112px]" /><Panel className="h-[112px]" /><Panel className="h-[112px]" />
          </div>
          <div className="grid gap-[21px] lg:grid-cols-3">
            <Panel strong className="h-[350px] animate-pulse lg:col-span-2" /><Panel className="h-[350px]" />
          </div>
        </div>
      ) : stage === "error" ? (
        <Panel strong className="p-[28px]">
          <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>This assignment did not load</h1>
          <p className="mt-[7px] max-w-[62ch]" style={{ color: MUTED }}>
            The connection dropped while we fetched the brief from {COURSE}. Nothing you typed was lost, it is still saved on this device.
          </p>
          <div className="mt-[21px] flex flex-wrap gap-[14px]">
            <Button className="sms-f sms-press min-h-[44px] px-[28px]" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor, borderRadius: 99 }} onClick={() => setStage("open")}>
              <AlertCircle size={15} aria-hidden="true" /> Try again
            </Button>
            <Button variant="secondary" className="sms-f sms-press min-h-[44px] px-[21px]" style={{ borderRadius: 99 }} onClick={() => navigate("student-dashboard")}>
              Go to my work
            </Button>
          </div>
        </Panel>
      ) : (
        <>
          {stage === "offline" ? (
            <div className="sms-rise mb-[21px] flex flex-wrap items-center gap-[14px] px-[21px] py-[14px]" style={{ borderRadius: 99, boxShadow: RING, backgroundColor: SURFACE_2 }} role="status">
              <Clock size={16} aria-hidden="true" />
              <span className="text-[15px]">You are offline. This is the copy saved at 09:14, and anything you submit now goes out when the connection returns.</span>
            </div>
          ) : null}

          {/* Hero band */}
          <Panel strong className="p-[28px]">
            <p style={label9}>{COURSE}, set by {INSTRUCTOR}</p>
            <h1 className="mt-[7px] text-[30px] leading-[1.15]" style={{ fontFamily: brand.fontHeading }}>{TITLE}</h1>
            <p className="mt-[14px] max-w-[68ch] leading-[1.55]" style={{ color: MUTED }}>{INSTRUCTIONS}</p>
            <div className="mt-[21px] flex flex-wrap items-center gap-[14px]">
              <Chip tone="accent">
                <Calendar size={15} aria-hidden="true" /> {closed ? "Closed 12 Dec, 23:59" : "Due Fri 12 Dec, 23:59"}
              </Chip>
              <Chip><FileText size={15} aria-hidden="true" /> File or typed answer</Chip>
              <Button
                variant="ghost"
                className="sms-f sms-press min-h-[44px] px-[14px] text-[15px] underline"
                style={{ borderRadius: 99, color: FG }}
                onClick={() => setNote("field-study-brief.pdf is downloading, 412 KB.")}
              >
                <Download size={15} aria-hidden="true" /> Download the brief, PDF 412 KB
              </Button>
            </div>
            <p role="status" className="mt-[14px] text-[15px]" style={{ color: MUTED }}>{note}</p>
          </Panel>

          {/* Three facts */}
          <div className="mt-[21px] grid gap-[21px] sm:grid-cols-2 lg:grid-cols-3" style={{ fontVariantNumeric: "tabular-nums" }}>
            <Panel className="px-[28px] py-[21px]" radius={99}>
              <Stat label="Closes" value={closed ? "Passed" : "2 days, 9 hours"} hint="12 Dec 2026, 23:59 IST" />
            </Panel>
            <Panel className="px-[28px] py-[21px]" radius={99}>
              <Stat label="Max marks" value="20" hint={stage === "graded" ? "Your marks: 17" : "Marks not released yet"} />
            </Panel>
            <Panel className="px-[28px] py-[21px]" radius={99}>
              <Stat label="Your versions" value={String(shown.length)} hint={closed ? "No further replacements" : "Replace as often as you like"} />
            </Panel>
          </div>

          {/* Work area */}
          <div className="mt-[21px] grid gap-[21px] lg:grid-cols-3">
            <Panel strong className="p-[28px] lg:col-span-2">
              <h2 className="text-[27px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
                {closed ? "Submissions are closed" : "Submit your work"}
              </h2>

              {closed ? (
                <div className="mt-[14px]">
                  <p className="max-w-[62ch] leading-[1.55]" style={{ color: MUTED }}>
                    The deadline passed on 12 December 2026 at 23:59, so this assignment no longer accepts a new version.
                    {stage === "closed" ? " Your last upload went in 13 minutes after the deadline and is flagged late for " + INSTRUCTOR + "." : " Your final version was on time."}
                  </p>
                  <div className="mt-[21px]">
                    <Chip>{stage === "closed" ? <AlertCircle size={15} aria-hidden="true" /> : <CheckCircle size={15} aria-hidden="true" />} {stage === "closed" ? "Flagged late" : "On time"}</Chip>
                  </div>
                </div>
              ) : (
                <>
                  <p className="mt-[7px] text-[15px]" style={{ color: MUTED }}>
                    Every submission replaces the one before it until Friday at 23:59. Only the latest one is graded.
                  </p>

                  <Tabs
                    className="mt-[21px]"
                    tabs={[{ key: "file", label: "Upload a file" }, { key: "typed", label: "Type an answer" }]}
                    active={method}
                    onChange={(k) => { setMethod(k); setConfirm(""); }}
                  />

                  {confirm ? (
                    <p
                      role="status"
                      className="sms-rise mt-[21px] flex items-start gap-[7px] px-[21px] py-[14px] text-[15px]"
                      style={{ borderRadius: 31, backgroundColor: brand.accentColor, color: brand.backgroundColor }}
                    >
                      <CheckCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" /> {confirm}
                    </p>
                  ) : null}

                  {method === "file" ? (
                    <div className="mt-[21px]">
                      <Label htmlFor="work-file">Choose your file</Label>
                      <p className="mt-[7px] text-[15px]" style={{ color: MUTED }}>
                        PDF, DOCX, PPTX, PNG or JPG, up to {MAX_MB} MB. On a slow connection a PDF uploads fastest.
                      </p>
                      <Input
                        id="work-file"
                        name="file_name"
                        type="file"
                        accept=".pdf,.docx,.pptx,.png,.jpg,.jpeg"
                        onChange={onPick}
                        aria-describedby={fileError ? "work-file-error" : undefined}
                        aria-invalid={fileError ? "true" : undefined}
                        className="sms-f mt-[14px] w-full px-[21px] py-[14px] text-[15px]"
                        style={{ borderRadius: 99, boxShadow: RING, backgroundColor: SURFACE_2 }}
                      />
                      {fileError ? (
                        <p id="work-file-error" className="sms-rise mt-[14px] flex items-start gap-[7px] text-[15px]" style={{ color: FG }}>
                          <AlertCircle size={16} aria-hidden="true" className="mt-[2px] shrink-0" /> {fileError}
                        </p>
                      ) : null}
                      {file ? (
                        <p className="sms-rise mt-[14px] text-[15px]" style={{ color: MUTED }}>
                          Ready to send: {file.name}, {file.size}.
                        </p>
                      ) : null}
                      <Button
                        className="sms-f sms-press mt-[21px] min-h-[44px] w-full px-[28px] sm:w-auto"
                        style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor, borderRadius: 99, boxShadow: "rgba(0,0,0,0.6) 0px 10px 22px -14px" }}
                        onClick={submitFile}
                      >
                        <Upload size={16} aria-hidden="true" /> Submit this file
                      </Button>
                    </div>
                  ) : (
                    <div className="mt-[21px]">
                      <p className="mb-[14px] text-[15px]" style={{ color: MUTED }}>
                        Write straight into the box. An empty answer cannot be submitted.
                      </p>
                      <DataForm
                        fields={ANSWER_FIELDS}
                        submitLabel="Submit typed answer"
                        successMessage="Your typed answer is saved against this assignment."
                        onSubmit={(values) => {
                          const words = String(values.text_answer || "").trim().split(/\s+/).filter(Boolean).length;
                          record("Typed answer, " + words + " words", "Typed in app");
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              <div className="my-[28px]" style={{ borderTop: "1px solid " + HAIR }} />

              <h3 className="text-[16px] font-semibold">What you have sent so far</h3>
              <p className="mt-[7px] text-[15px]" style={{ color: MUTED }}>
                {INSTRUCTOR} grades the version marked current.
              </p>
              <div className="mt-[14px] sms-rise">
                <DataList
                  items={shown}
                  layout="rows"
                  state={shown.length ? "ready" : "empty"}
                  emptyText="Nothing submitted yet. Your versions will be listed here with the time each one went in."
                />
              </div>
            </Panel>

            {/* Marks and feedback */}
            <div className="space-y-[21px]">
              <Panel className="p-[28px]">
                <h2 className="text-[27px] leading-tight" style={{ fontFamily: brand.fontHeading }}>Marks and feedback</h2>
                {stage === "graded" ? (
                  <div className="sms-rise mt-[14px]">
                    <div className="flex items-end gap-[7px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                      <span className="text-[30px] font-semibold leading-none">17</span>
                      <span className="text-[16px]" style={{ color: MUTED }}>out of 20</span>
                    </div>
                    <div className="mt-[14px]"><Chip tone="accent"><CheckCircle size={15} aria-hidden="true" /> Released 15 Dec 2026</Chip></div>
                    <p className="mt-[21px] leading-[1.55]">
                      Your three household profiles are sharply observed, especially the price against fragrance trade off in the Kothrud interview. Tighten the method note: say how you picked the households and how long each interview ran. One source for the sachet pricing claim would lift this to a distinction.
                    </p>
                    <div className="mt-[21px] flex items-center gap-[14px]">
                      <Avatar name="Meera Iyer" />
                      <span className="text-[15px]" style={{ color: MUTED }}>{INSTRUCTOR}, marked 15 Dec 2026</span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-[14px]">
                    <Empty
                      title="Grading in progress"
                      description={INSTRUCTOR + " releases marks for the whole class at once. You will get an email the moment yours is out, and this panel will show your marks out of 20 with written feedback."}
                    />
                  </div>
                )}
              </Panel>

              <Panel className="p-[28px]">
                <h3 className="text-[16px] font-semibold">How lateness is decided</h3>
                <ul className="mt-[14px] space-y-[14px] text-[15px]" style={{ color: MUTED }}>
                  <li className="flex gap-[7px]"><CheckCircle size={15} aria-hidden="true" className="mt-[2px] shrink-0" /> Sent before 12 Dec, 23:59 IST: recorded as on time.</li>
                  <li className="flex gap-[7px]"><AlertCircle size={15} aria-hidden="true" className="mt-[2px] shrink-0" /> Sent after it: flagged late with the exact minute, and {INSTRUCTOR} sees the flag.</li>
                  <li className="flex gap-[7px]"><Clock size={15} aria-hidden="true" className="mt-[2px] shrink-0" /> The clock runs on the server, not on your phone.</li>
                </ul>
              </Panel>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="mt-[28px]">
        <Separator />
        <div className="mt-[21px] flex flex-wrap items-center justify-between gap-[14px]">
          <p className="text-[15px]" style={{ color: MUTED }}>
            studentms keeps your files and marks inside {COURSE}. Only you and {INSTRUCTOR} can open them.
          </p>
          <div className="flex items-center gap-[14px]">
            <Label htmlFor="stage-preview" className="text-[15px]">Preview state</Label>
            <Select
              id="stage-preview"
              value={stage}
              onChange={(e) => { setStage(e.target.value); setConfirm(""); setNote(""); setFileError(""); }}
              options={STAGES}
              className="sms-f min-h-[44px] w-[232px] px-[21px] text-[15px]"
              style={{ borderRadius: 99, boxShadow: RING, backgroundColor: SURFACE_2, color: FG }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
