// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Badge, Avatar, Separator, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, Package, CheckCircle } = Icons;

// studentms, Account & privacy. Serves US-003 (session end), US-006 (withdraw consent, deletion), US-007 (data residency in India).
const ACCOUNT = {
  full_name: "Ananya Raghavan",
  email: "ananya.raghavan@sncollege.edu.in",
  role: "Instructor",
  created_at: "14 August 2026",
};

const CONSENT_RECORD = {
  notice_version: "v2.1",
  consented_at: "14 August 2026, 09:12 IST",
};

const SESSIONS = [
  {
    id: "ses_9f2a",
    current: true,
    title: "This device, Chrome on Windows",
    subtitle: "Pune, active now",
    meta: "Signed in today, 08:55 IST",
    badge: "Current session",
  },
  {
    id: "ses_7c14",
    title: "Safari on iPhone 13",
    subtitle: "Pune, last active 9 Dec, 21:14 IST",
    meta: "Ends 10 Dec, 21:14 IST",
    badge: "Signed in",
  },
  {
    id: "ses_4b82",
    title: "Chrome on Android",
    subtitle: "Nashik, last active 7 Dec, 18:02 IST",
    meta: "Ended after 30 minutes idle",
    badge: "Session expired",
  },
  {
    id: "ses_2a57",
    title: "Firefox on lab PC, Room 3",
    subtitle: "Campus computer lab, last active 5 Dec, 15:40 IST",
    meta: "Ends 12 Dec, 15:40 IST",
    badge: "Signed in",
  },
];

const RESIDENCY = [
  "Accounts, courses, submissions and grades: database hosted in Mumbai, ap-south-1.",
  "Files you or your students upload: Amazon S3 bucket in Mumbai, ap-south-1.",
  "Nightly backups: same Mumbai region. Nothing is copied outside India.",
];

const RETAINED = [
  {
    what: "Marks and written feedback you released",
    why: "Kept 3 years as the college examination record. Your name is replaced by a staff reference.",
  },
  {
    what: "Assignment titles and due dates in courses you ran",
    why: "Students keep the record of work they were set.",
  },
  {
    what: "Consent and deletion records",
    why: "Proof that this request was made and handled, as the DPDP Act requires.",
  },
];

const REQUEST_STEPS = ["Received", "Identity checked", "Data removed or anonymised"];

const CONFIRM_COPY = {
  signout: {
    title: "End this session?",
    body: "You will be signed out on this device and sent back to sign in. Grading you have already saved stays saved.",
    confirm: "Sign out",
  },
  others: {
    title: "Sign out of every other device?",
    body: "Sessions on your phone and any shared lab machine end straight away. This device stays signed in.",
    confirm: "Sign out other devices",
  },
  revoke: {
    title: "End this session?",
    body: "The device loses access immediately and has to sign in again.",
    confirm: "End session",
  },
  withdraw: {
    title: "Withdraw your consent?",
    body: "studentms stops processing your personal data for anything new. Your account is locked for sign-in until you consent again, and your courses stay with the college.",
    confirm: "Withdraw consent",
  },
  delete: {
    title: "Send this deletion request?",
    body: "We record the request today and remove or anonymise your personal data within 30 days. A short list of records stays with the college, set out under 'What stays after deletion'.",
    confirm: "Send request",
  },
};

export default function Screen() {
  const navigate = useNavigate();
  const [sessions, setSessions] = React.useState(SESSIONS);
  const [consent, setConsent] = React.useState({ status: "Active", withdrawn_at: null });
  const [request, setRequest] = React.useState(null);
  const [dialog, setDialog] = React.useState(null);
  const [notice, setNotice] = React.useState(null);
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    if (!dialog) return;
    const onKey = (e) => {
      if (e.key === "Escape") setDialog(null);
    };
    window.addEventListener("keydown", onKey);
    if (dialogRef.current) dialogRef.current.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog]);

  const ink = brand.primaryColor;
  const accent = brand.accentColor;
  const paper = brand.backgroundColor;
  const fg = brand.neutralColor;
  const muted = "rgba(36,36,38,0.68)";
  const hair = "rgba(36,36,38,0.16)";
  const panel = {
    backgroundColor: "rgba(255,255,255,0.58)",
    border: "1px solid " + hair,
    borderRadius: "31px",
    boxShadow: "rgba(0,0,0,0.6) 0px 10px 22px -14px",
  };
  const darkPanel = {
    backgroundColor: ink,
    color: paper,
    borderRadius: "31px",
    boxShadow: "rgb(58, 58, 63) 0px 0px 0px 1.51069px inset, rgba(0, 0, 0, 0.55) 0px 40px 70px -30px",
  };
  const headingFont = { fontFamily: brand.fontHeading };
  const ease = "450ms cubic-bezier(0.2, 0.9, 0.2, 1.3)";

  const chip = (text, dark) => (
    <span
      className="inline-flex items-center gap-2 px-4 py-1 text-[15px]"
      style={{
        borderRadius: "99px",
        border: "1px solid " + (dark ? "rgba(236,235,231,0.35)" : hair),
        color: dark ? paper : fg,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {text}
    </span>
  );

  const confirm = () => {
    if (!dialog) return;
    const kind = dialog.kind;
    if (kind === "signout") {
      setDialog(null);
      navigate("auth");
      return;
    }
    if (kind === "others") {
      setSessions((s) => s.filter((x) => x.current));
      setNotice({ text: "Signed out of 3 other devices. Each one has to sign in again." });
    }
    if (kind === "revoke") {
      setSessions((s) => s.filter((x) => x.id !== dialog.target.id));
      setNotice({ text: "Session ended on " + dialog.target.title.replace("This device, ", "") + "." });
    }
    if (kind === "withdraw") {
      setConsent({ status: "Withdrawn", withdrawn_at: "10 December 2026, 10:04 IST" });
      setNotice({ text: "Consent withdrawn. We stop processing your data for anything new from now." });
    }
    if (kind === "delete") {
      setRequest({
        id: "DEL-2412-07",
        type: dialog.values.request_type || "Withdraw consent and delete my account and data",
        note: dialog.values.note,
        requested_at: "10 December 2026, 10:04 IST",
        status: "Received",
        complete_by: "9 January 2027",
      });
      setConsent({ status: "Withdrawn", withdrawn_at: "10 December 2026, 10:04 IST" });
      setNotice({ text: "Request DEL-2412-07 recorded. We will email ananya.raghavan@sncollege.edu.in at every step." });
    }
    setDialog(null);
  };

  const copy = dialog ? CONFIRM_COPY[dialog.kind] : null;

  return (
    <div className="min-h-full w-full" style={{ backgroundColor: paper, color: fg, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes smsRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .sms-rise { animation: smsRise 500ms cubic-bezier(0.2, 0.9, 0.2, 1.3) both; }
        .sms-focus:focus-visible { outline: 2px solid ${accent}; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { .sms-rise { animation: none; } }
      `}</style>

      <div className="mx-auto w-full px-4 py-7 sm:px-7" style={{ maxWidth: "1560px" }}>
        {/* Hero band */}
        <header className="p-7 sm:p-7" style={darkPanel}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h1 className="text-[30px] leading-tight" style={headingFont}>
                Account &amp; privacy
              </h1>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "rgba(236,235,231,0.78)" }}>
                End your sessions, withdraw the consent you gave at sign-up, ask us to delete your data, and see
                exactly where studentms keeps it.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Avatar name={ACCOUNT.full_name} />
                <div>
                  <p className="text-[16px]">{ACCOUNT.full_name}</p>
                  <p className="text-[15px]" style={{ color: "rgba(236,235,231,0.72)", fontVariantNumeric: "tabular-nums" }}>
                    {ACCOUNT.email}
                  </p>
                </div>
                {chip(ACCOUNT.role, true)}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <p className="text-[15px]" style={{ color: "rgba(236,235,231,0.72)", fontVariantNumeric: "tabular-nums" }}>
                This session ends at 10:34 IST if you stop working.
              </p>
              <Button
                className="sms-focus min-h-[44px] px-6"
                onClick={() => setDialog({ kind: "signout" })}
                style={{ backgroundColor: paper, color: ink, borderRadius: "99px" }}
              >
                Sign out
              </Button>
            </div>
          </div>
        </header>

        <p aria-live="polite" className="sr-only">
          {notice ? notice.text : ""}
        </p>
        {notice ? (
          <div
            className="sms-rise mt-6 flex items-start gap-3 px-6 py-4 text-[16px]"
            style={{ borderRadius: "31px", border: "1px solid " + hair, backgroundColor: "rgba(0,30,54,0.06)" }}
          >
            <CheckCircle size={18} aria-hidden="true" style={{ color: accent, marginTop: "2px" }} />
            <p className="flex-1">{notice.text}</p>
            <button
              type="button"
              aria-label="Dismiss this message"
              className="sms-focus min-h-[44px] min-w-[44px]"
              style={{ borderRadius: "99px" }}
              onClick={() => setNotice(null)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {/* Grid */}
        <div className="mt-7 grid gap-7 lg:grid-cols-3">
          <div className="space-y-7 lg:col-span-2">
            {/* Sessions */}
            <section aria-labelledby="h-sessions" className="p-6 sm:p-7" style={panel}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 id="h-sessions" className="text-[27px] leading-tight" style={headingFont}>
                    Where you are signed in
                  </h2>
                  <p className="mt-1 max-w-lg text-[16px]" style={{ color: muted }}>
                    A session ends after 30 minutes without activity, or after 7 days, whichever comes first. After
                    that the device has to sign in again.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  className="sms-focus min-h-[44px] px-5"
                  style={{ borderRadius: "99px", border: "1px solid " + hair }}
                  onClick={() => setDialog({ kind: "others" })}
                  disabled={sessions.filter((s) => !s.current).length === 0}
                >
                  Sign out other devices
                </Button>
              </div>

              <div className="mt-6">
                <DataList
                  items={sessions}
                  layout="rows"
                  state="ready"
                  emptyText="Only this device is signed in. Every other session has ended."
                  actions={[{ key: "revoke", label: "End session" }]}
                  onAction={(key, item) =>
                    setDialog(item.current ? { kind: "signout" } : { kind: "revoke", target: item })
                  }
                />
              </div>
            </section>

            {/* Consent and data rights */}
            <section aria-labelledby="h-consent" className="p-6 sm:p-7" style={panel}>
              <h2 id="h-consent" className="text-[27px] leading-tight" style={headingFont}>
                Your consent and your data
              </h2>
              <p className="mt-1 max-w-xl text-[16px]" style={{ color: muted }}>
                Withdrawing consent is as simple as giving it. Deletion is a separate, bigger step.
              </p>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                style={{ borderRadius: "99px", border: "1px solid " + hair, backgroundColor: "rgba(255,255,255,0.7)" }}
              >
                <div>
                  <h3 className="text-[16px]">Privacy notice {CONSENT_RECORD.notice_version}</h3>
                  <p className="text-[15px]" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
                    {consent.status === "Active"
                      ? "Consent given " + CONSENT_RECORD.consented_at
                      : "Consent withdrawn " + consent.withdrawn_at}
                  </p>
                </div>
                <Badge
                  className="px-4 py-1 text-[15px]"
                  style={{
                    borderRadius: "99px",
                    backgroundColor: consent.status === "Active" ? "rgba(0,30,54,0.08)" : ink,
                    color: consent.status === "Active" ? accent : paper,
                  }}
                >
                  {consent.status === "Active" ? "Consent active" : "Consent withdrawn"}
                </Badge>
                <Button
                  variant="secondary"
                  className="sms-focus min-h-[44px] px-5"
                  style={{ borderRadius: "99px", border: "1px solid " + hair }}
                  disabled={consent.status !== "Active"}
                  onClick={() => setDialog({ kind: "withdraw" })}
                >
                  Withdraw consent
                </Button>
              </div>
              {consent.status !== "Active" ? (
                <p className="mt-3 text-[15px]" style={{ color: muted }}>
                  Already withdrawn. To use studentms again you will be asked to read notice {CONSENT_RECORD.notice_version} and
                  consent once more.
                </p>
              ) : null}

              <div className="my-6">
                <Separator />
              </div>

              <h3 className="text-[16px]">Ask us to delete your data</h3>
              {request ? (
                <p className="mt-2 max-w-xl text-[16px]" style={{ color: muted }}>
                  You have an open request. Its progress is below. To change it, reply to the confirmation email we
                  sent you.
                </p>
              ) : (
                <div className="mt-4 max-w-xl">
                  <DataForm
                    fields={[
                      {
                        key: "request_type",
                        label: "What do you want us to do",
                        type: "select",
                        required: true,
                        options: [
                          "Withdraw consent and stop further processing",
                          "Withdraw consent and delete my account and data",
                        ],
                      },
                      {
                        key: "note",
                        label: "Anything we should know (optional)",
                        type: "textarea",
                        placeholder: "For example: finish grading CS-204 Unit 3 before you remove my account.",
                      },
                      {
                        key: "confirm",
                        label: "I understand my submissions, marks and feedback will be removed or anonymised",
                        type: "checkbox",
                        required: true,
                      },
                    ]}
                    submitLabel="Review request"
                    successMessage="Request drafted. Confirm it in the box that just opened."
                    onSubmit={(values) => setDialog({ kind: "delete", values })}
                  />
                </div>
              )}

              <h3 className="mt-7 text-[16px]">Request history</h3>
              <div className="mt-4">
                {request ? (
                  <div
                    className="sms-rise p-6"
                    style={{ borderRadius: "31px", border: "1px solid " + hair, backgroundColor: "rgba(255,255,255,0.7)" }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[16px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                          Request {request.id}
                        </p>
                        <p className="text-[15px]" style={{ color: muted }}>
                          {request.type}
                        </p>
                      </div>
                      <Badge
                        className="px-4 py-1 text-[15px]"
                        style={{ borderRadius: "99px", backgroundColor: accent, color: paper }}
                      >
                        {request.status}
                      </Badge>
                    </div>
                    <ol className="mt-6 space-y-4">
                      {REQUEST_STEPS.map((label, i) => (
                        <li key={label} aria-current={i === 0 ? "step" : undefined} className="flex items-start gap-3">
                          <span
                            className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center text-[15px]"
                            style={{
                              borderRadius: "99px",
                              backgroundColor: i === 0 ? accent : "transparent",
                              border: "1px solid " + (i === 0 ? accent : hair),
                              color: i === 0 ? paper : muted,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {i === 0 ? <Check size={12} aria-hidden="true" /> : i + 1}
                          </span>
                          <div>
                            <p className="text-[16px]">{label}</p>
                            <p className="text-[15px]" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
                              {i === 0 ? request.requested_at : "Expected by " + request.complete_by}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    {request.note ? (
                      <p className="mt-6 text-[15px]" style={{ color: muted }}>
                        Your note: {request.note}
                      </p>
                    ) : null}
                    <p className="mt-6 text-[15px]" style={{ color: muted }}>
                      We finish within 30 days and email you when it is done. The records under "What stays after
                      deletion" remain with the college.
                    </p>
                  </div>
                ) : (
                  <Empty
                    title="No requests on your account"
                    description="When you withdraw consent or ask for deletion, the request, its date and what happens next appear here."
                  />
                )}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="space-y-7">
            <section aria-labelledby="h-residency" className="p-6 sm:p-7" style={darkPanel}>
              <h2 id="h-residency" className="text-[27px] leading-tight" style={headingFont}>
                Where your data is kept
              </h2>
              <p className="mt-2 text-[16px]" style={{ color: "rgba(236,235,231,0.78)" }}>
                Everything studentms stores for this college stays inside India.
              </p>
              <ul className="mt-6 space-y-4">
                {RESIDENCY.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-[16px] leading-relaxed">
                    <Package size={16} aria-hidden="true" style={{ marginTop: "4px", color: "rgba(236,235,231,0.8)" }} />
                    <span style={{ color: "rgba(236,235,231,0.9)" }}>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">{chip("Region ap-south-1, Mumbai", true)}</div>
            </section>

            <section aria-labelledby="h-retained" className="p-6 sm:p-7" style={panel}>
              <h2 id="h-retained" className="text-[27px] leading-tight" style={headingFont}>
                What stays after deletion
              </h2>
              <p className="mt-2 text-[16px]" style={{ color: muted }}>
                The college must keep these for a stated lawful purpose. Everything else goes.
              </p>
              <ul className="mt-6 space-y-4">
                {RETAINED.map((item) => (
                  <li key={item.what}>
                    <p className="text-[16px]">{item.what}</p>
                    <p className="text-[15px] leading-relaxed" style={{ color: muted }}>
                      {item.why}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="h-help" className="p-6 sm:p-7" style={panel}>
              <h2 id="h-help" className="text-[27px] leading-tight" style={headingFont}>
                Back to work
              </h2>
              <p className="mt-2 text-[16px]" style={{ color: muted }}>
                Account since {ACCOUNT.created_at}.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button
                  variant="secondary"
                  className="sms-focus min-h-[44px] justify-between px-6"
                  style={{ borderRadius: "99px", border: "1px solid " + hair }}
                  onClick={() => navigate("instructor-dashboard")}
                >
                  Instructor dashboard
                  <ChevronRight size={16} aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  className="sms-focus min-h-[44px] justify-between px-6"
                  style={{ borderRadius: "99px", border: "1px solid " + hair }}
                  onClick={() => navigate("assignment")}
                >
                  Assignment workspace
                  <ChevronRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </section>
          </div>
        </div>

        {/* Footer band */}
        <footer
          className="mt-7 flex flex-wrap items-center justify-between gap-4 px-7 py-6 text-[15px]"
          style={{ borderRadius: "99px", border: "1px solid " + hair }}
        >
          <p style={{ color: muted }}>
            studentms, privacy notice {CONSENT_RECORD.notice_version}. Data stored in Mumbai, ap-south-1.
          </p>
          <p style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>Last reviewed 2 December 2026</p>
        </footer>
      </div>

      {/* Confirm dialog */}
      {dialog ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          style={{ backgroundColor: "rgba(24,24,26,0.55)" }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dlg-title"
            aria-describedby="dlg-body"
            tabIndex={-1}
            ref={dialogRef}
            className="sms-rise w-full max-w-md p-7"
            style={{
              backgroundColor: paper,
              borderRadius: "31px",
              boxShadow: "rgba(0,0,0,0.55) 0px 40px 70px -30px",
              border: "1px solid " + hair,
            }}
          >
            <h2 id="dlg-title" className="text-[27px] leading-tight" style={headingFont}>
              {copy.title}
            </h2>
            <p id="dlg-body" className="mt-3 text-[16px] leading-relaxed" style={{ color: muted }}>
              {dialog.kind === "revoke" ? dialog.target.title + ". " + copy.body : copy.body}
            </p>
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="secondary"
                className="sms-focus min-h-[44px] px-6"
                style={{ borderRadius: "99px", border: "1px solid " + hair }}
                onClick={() => setDialog(null)}
              >
                Keep things as they are
              </Button>
              <Button
                className="sms-focus min-h-[44px] px-6"
                style={{ backgroundColor: accent, color: paper, borderRadius: "99px", transition: "transform " + ease }}
                onClick={confirm}
              >
                {copy.confirm}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
