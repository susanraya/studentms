// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardContent, Input, Label, Select, Checkbox, Separator, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, ChevronRight, Users, FileText, Clock, Upload, AlertCircle, CheckCircle } = Icons;

// Sign in & sign up - studentms. Pre-sign-in page: no app shell around it.

const NOTICE_VERSION = "v2.3";
const NOTICE_UPDATED = "14 Nov 2026";
const NOTICE_POINTS = [
  "We collect your name, email, the files and answers you hand in, and the marks your instructor records.",
  "We use them for one purpose: running your course. Enrolment, grading, and result emails.",
  "Uploads live in Amazon S3 in the Mumbai region. Your data stays in India.",
  "You can withdraw consent or ask for deletion any time from Account & privacy.",
];

const INSTRUCTOR_EMAILS = ["r.menon@nalandacollege.edu.in", "priya.iyer@nalandacollege.edu.in"];
const STUDENT_EMAILS = [
  "aarav.deshpande@stu.nalandacollege.edu.in",
  "fatima.sheikh@stu.nalandacollege.edu.in",
  "joel.mathew@stu.nalandacollege.edu.in",
  "ananya.rao@stu.nalandacollege.edu.in",
];

const PW_RULES = [
  { key: "len", label: "8 characters or more", test: (v) => v.length >= 8 },
  { key: "letter", label: "At least one letter", test: (v) => /[A-Za-z]/.test(v) },
  { key: "digit", label: "At least one number", test: (v) => /[0-9]/.test(v) },
];

const MODES = [
  { key: "signin", label: "Sign in" },
  { key: "signup", label: "Create account" },
  { key: "reset", label: "Reset password" },
];

const CREAM = "#ecebe7";
const INK = "#001e36";
const INPUT_CLASS =
  "ss-focus w-full h-12 px-5 text-[16px] border bg-transparent placeholder:opacity-50";
const inputStyle = {
  borderRadius: 99,
  borderColor: "rgba(236,235,231,0.3)",
  backgroundColor: "rgba(236,235,231,0.07)",
  color: CREAM,
  fontFamily: brand.fontBody,
};

const FieldRow = ({ id, label, hint, error, children }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="block text-[16px] font-medium" style={{ color: CREAM }}>
      {label}
    </Label>
    {hint ? (
      <p className="text-[15px] leading-relaxed" style={{ color: "rgba(236,235,231,0.62)" }}>
        {hint}
      </p>
    ) : null}
    {children}
    {error ? (
      <p
        id={`${id}-error`}
        role="alert"
        className="flex items-start gap-2 px-4 py-2 text-[15px] font-medium"
        style={{ color: CREAM, backgroundColor: "rgba(236,235,231,0.12)", borderRadius: 31 }}
      >
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{error}</span>
      </p>
    ) : null}
  </div>
);

export default function Screen() {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState("signin");
  const [v, setV] = React.useState({
    full_name: "",
    email: "",
    password: "",
    role: "student",
    consent: false,
    new_password: "",
    confirm_password: "",
  });
  const [errors, setErrors] = React.useState({});
  const [banner, setBanner] = React.useState(null);
  const [busy, setBusy] = React.useState(null);
  const [created, setCreated] = React.useState(null);
  const [stage, setStage] = React.useState("request"); // request | sent | confirm | done
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const set = (k, val) => {
    setV((p) => ({ ...p, [k]: val }));
    setErrors((p) => ({ ...p, [k]: undefined }));
    setBanner(null);
  };

  const switchMode = (k) => {
    setMode(k);
    setErrors({});
    setBanner(null);
    setCreated(null);
    setStage("request");
  };

  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
  const run = (key, fn) => {
    setBusy(key);
    timer.current = setTimeout(() => {
      setBusy(null);
      fn();
    }, 700);
  };

  const submitSignIn = (e) => {
    e.preventDefault();
    const er = {};
    if (!emailOk(v.email)) er.email = "Enter your college email, like name@stu.nalandacollege.edu.in";
    if (!v.password) er.password = "Enter your password to continue.";
    setErrors(er);
    if (Object.keys(er).length) return;
    run("signin", () => {
      const mail = v.email.trim().toLowerCase();
      if (INSTRUCTOR_EMAILS.includes(mail)) return navigate("instructor-dashboard");
      if (STUDENT_EMAILS.includes(mail)) return navigate("student-dashboard");
      setBanner({
        title: "We could not sign you in",
        body: "That email and password do not match an account. Check both and try again, or reset your password.",
      });
    });
  };

  const submitSignUp = (e) => {
    e.preventDefault();
    const er = {};
    if (!v.full_name.trim()) er.full_name = "Your instructor needs your full name on the roster.";
    if (!emailOk(v.email)) er.email = "Enter a valid email. Results and reminders go there.";
    const failed = PW_RULES.filter((r) => !r.test(v.password));
    if (failed.length) er.password = `Password needs: ${failed.map((r) => r.label.toLowerCase()).join(", ")}.`;
    if (!v.consent) er.consent = "Tick the consent box to create your account. Nothing is stored until you do.";
    setErrors(er);
    if (Object.keys(er).length) return;
    run("signup", () => {
      const mail = v.email.trim().toLowerCase();
      if (INSTRUCTOR_EMAILS.includes(mail) || STUDENT_EMAILS.includes(mail)) {
        setErrors({ email: "That email is already in use. Sign in instead, or reset the password." });
        return;
      }
      setCreated({ role: v.role, at: "10 Dec 2026, 2:32 pm IST" });
    });
  };

  const submitResetRequest = (e) => {
    e.preventDefault();
    if (!emailOk(v.email)) {
      setErrors({ email: "Enter the email you signed up with." });
      return;
    }
    setErrors({});
    run("reset", () => setStage("sent"));
  };

  const submitNewPassword = (e) => {
    e.preventDefault();
    const er = {};
    const failed = PW_RULES.filter((r) => !r.test(v.new_password));
    if (failed.length) er.new_password = `Password needs: ${failed.map((r) => r.label.toLowerCase()).join(", ")}.`;
    if (v.confirm_password !== v.new_password) er.confirm_password = "The two passwords do not match.";
    setErrors(er);
    if (Object.keys(er).length) return;
    run("confirm", () => setStage("done"));
  };

  const cardStyle = {
    backgroundColor: INK,
    borderRadius: 50,
    boxShadow: "rgb(58,58,63) 0px 0px 0px 1.51069px inset, rgba(0,0,0,0.55) 0px 40px 70px -30px",
  };
  const ctaStyle = { backgroundColor: CREAM, color: INK, borderRadius: 99, fontFamily: brand.fontBody };
  const quietBtn = "ss-focus text-[15px] font-medium underline underline-offset-4";

  const RuleList = ({ value }) => (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
      {PW_RULES.map((r) => {
        const ok = r.test(value);
        return (
          <li key={r.key} className="flex items-center gap-2 text-[15px]" style={{ color: ok ? CREAM : "rgba(236,235,231,0.62)" }}>
            {ok ? <Check className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}
            <span>{r.label}</span>
            <span className="sr-only">{ok ? "met" : "not met yet"}</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <style>{`
        .ss-focus:focus-visible{outline:2px solid ${INK};outline-offset:3px;border-radius:99px}
        .ss-card .ss-focus:focus-visible{outline-color:${CREAM}}
        .ss-cta{transition:transform 450ms cubic-bezier(0.2,0.9,0.2,1.3),filter 450ms cubic-bezier(0.2,0.9,0.2,1.3)}
        .ss-cta:hover{transform:translateY(-2px)}
        .ss-cta:active{transform:translateY(0);filter:brightness(0.92)}
        .ss-enter{animation:ssIn 500ms cubic-bezier(0.2,0.9,0.2,1.3) both}
        @keyframes ssIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion:reduce){.ss-enter{animation:none}.ss-cta{transition:none}.ss-cta:hover{transform:none}}
      `}</style>

      <div className="mx-auto w-full max-w-[1560px] px-6 py-7 sm:px-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[30px] leading-none" style={{ fontFamily: brand.fontHeading }}>studentms</p>
          <span
            className="flex items-center gap-2 px-4 py-2 text-[15px]"
            style={{ borderRadius: 99, border: "1px solid rgba(24,24,26,0.16)", color: brand.neutralColor }}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            Low-bandwidth mode on. This page loads under 60 KB.
          </span>
        </header>

        <div className="grid gap-6 pt-7 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
              Hand in your work, get it back marked.
            </h1>
            <p className="max-w-[58ch] pt-3 text-[16px] leading-relaxed" style={{ color: brand.neutralColor }}>
              One place for the assignments Nalanda College sets you: upload a PDF or type your answer, resubmit until the
              deadline, and read your feedback when it is released.
            </p>

            <div className="pt-6">
              <Tabs tabs={MODES} active={mode} onChange={switchMode} className="max-w-md" />
            </div>

            <Card className="ss-card mt-4 border-0" style={cardStyle}>
              <CardContent className="p-6 sm:p-7" style={{ color: CREAM }}>
                {banner ? (
                  <div
                    role="alert"
                    className="ss-enter mb-6 flex items-start gap-3 px-5 py-4"
                    style={{ borderRadius: 31, backgroundColor: "rgba(236,235,231,0.12)" }}
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[16px] font-semibold">{banner.title}</p>
                      <p className="pt-1 text-[15px] leading-relaxed" style={{ color: "rgba(236,235,231,0.78)" }}>{banner.body}</p>
                    </div>
                  </div>
                ) : null}

                {/* ---------- SIGN IN ---------- */}
                {mode === "signin" ? (
                  <form key="signin" className="ss-enter space-y-6" onSubmit={submitSignIn} noValidate>
                    <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>Sign in</h2>
                    <FieldRow id="email" label="Email" error={errors.email}>
                      <Input
                        id="email" name="email" type="email" autoComplete="email" value={v.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                        className={INPUT_CLASS} style={inputStyle}
                      />
                    </FieldRow>
                    <FieldRow id="password" label="Password" error={errors.password}>
                      <Input
                        id="password" name="password" type="password" autoComplete="current-password" value={v.password}
                        onChange={(e) => set("password", e.target.value)}
                        aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined}
                        className={INPUT_CLASS} style={inputStyle}
                      />
                    </FieldRow>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <Button type="submit" disabled={busy === "signin"} className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold disabled:opacity-60" style={ctaStyle}>
                        {busy === "signin" ? "Signing you in." : "Sign in"}
                      </Button>
                      <button type="button" className={quietBtn} style={{ color: "rgba(236,235,231,0.82)" }} onClick={() => switchMode("reset")}>
                        Forgotten your password?
                      </button>
                    </div>
                    <p className="text-[15px]" style={{ color: "rgba(236,235,231,0.62)" }}>
                      Sessions end after 30 minutes without activity, so a shared phone stays safe.
                    </p>
                  </form>
                ) : null}

                {/* ---------- SIGN UP ---------- */}
                {mode === "signup" && !created ? (
                  <form key="signup" className="ss-enter space-y-6" onSubmit={submitSignUp} noValidate>
                    <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>Create your account</h2>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FieldRow id="full_name" label="Full name" error={errors.full_name}>
                        <Input id="full_name" value={v.full_name} autoComplete="name"
                          onChange={(e) => set("full_name", e.target.value)}
                          aria-invalid={!!errors.full_name} aria-describedby={errors.full_name ? "full_name-error" : undefined}
                          className={INPUT_CLASS} style={inputStyle} />
                      </FieldRow>
                      <FieldRow id="role" label="I am joining as">
                        <Select id="role" value={v.role} onChange={(e) => set("role", e.target.value)} className={INPUT_CLASS} style={inputStyle}>
                          <option value="student">Student</option>
                          <option value="instructor">Instructor</option>
                        </Select>
                      </FieldRow>
                    </div>
                    <FieldRow id="email" label="Email" hint="Use your college address. New assignments and released grades are emailed here." error={errors.email}>
                      <Input id="email" type="email" autoComplete="email" value={v.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                        className={INPUT_CLASS} style={inputStyle} />
                    </FieldRow>
                    <FieldRow id="password" label="Password" error={errors.password}>
                      <Input id="password" type="password" autoComplete="new-password" value={v.password}
                        onChange={(e) => set("password", e.target.value)}
                        aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined}
                        className={INPUT_CLASS} style={inputStyle} />
                      <RuleList value={v.password} />
                    </FieldRow>

                    <div style={{ borderTop: "1px solid rgba(236,235,231,0.18)" }} />

                    <div className="space-y-3">
                      <h3 className="text-[16px] font-semibold">Privacy notice {NOTICE_VERSION}, updated {NOTICE_UPDATED}</h3>
                      <ul className="space-y-2">
                        {NOTICE_POINTS.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed" style={{ color: "rgba(236,235,231,0.78)" }}>
                            <ChevronRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-start gap-3 pt-1">
                        <Checkbox id="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)}
                          aria-describedby={errors.consent ? "consent-error" : undefined} className="ss-focus mt-1 h-5 w-5" />
                        <Label htmlFor="consent" className="text-[16px] leading-relaxed" style={{ color: CREAM }}>
                          I have read the notice and I consent to studentms processing my data for this course.
                        </Label>
                      </div>
                      {errors.consent ? (
                        <p id="consent-error" role="alert" className="flex items-start gap-2 px-4 py-2 text-[15px] font-medium"
                          style={{ color: CREAM, backgroundColor: "rgba(236,235,231,0.12)", borderRadius: 31 }}>
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{errors.consent}</span>
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Button type="submit" disabled={busy === "signup"} className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold disabled:opacity-60" style={ctaStyle}>
                        {busy === "signup" ? "Creating your account." : "Create account"}
                      </Button>
                      <button type="button" className={quietBtn} style={{ color: "rgba(236,235,231,0.82)" }} onClick={() => switchMode("signin")}>
                        I already have an account
                      </button>
                    </div>
                  </form>
                ) : null}

                {mode === "signup" && created ? (
                  <div key="made" className="ss-enter space-y-4">
                    <CheckCircle className="h-8 w-8" aria-hidden="true" />
                    <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>You are in, {v.full_name.split(" ")[0]}.</h2>
                    <p className="max-w-[56ch] text-[16px] leading-relaxed" style={{ color: "rgba(236,235,231,0.78)" }}>
                      Consent recorded against notice {NOTICE_VERSION} on {created.at}. You can withdraw it later from Account
                      and privacy, and your password is stored hashed, never in readable form.
                    </p>
                    <Button
                      className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold" style={ctaStyle}
                      onClick={() => navigate(created.role === "instructor" ? "instructor-dashboard" : "student-dashboard")}
                    >
                      {created.role === "instructor" ? "Go to my courses" : "Go to my assignments"}
                    </Button>
                  </div>
                ) : null}

                {/* ---------- RESET ---------- */}
                {mode === "reset" ? (
                  <div key={`reset-${stage}`} className="ss-enter space-y-6">
                    <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>
                      {stage === "confirm" ? "Set a new password" : "Reset your password"}
                    </h2>

                    {stage === "request" ? (
                      <form className="space-y-6" onSubmit={submitResetRequest} noValidate>
                        <FieldRow id="email" label="Email" hint="The link works once and expires 30 minutes after it is sent." error={errors.email}>
                          <Input id="email" type="email" autoComplete="email" value={v.email}
                            onChange={(e) => set("email", e.target.value)}
                            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                            className={INPUT_CLASS} style={inputStyle} />
                        </FieldRow>
                        <div className="flex flex-wrap items-center gap-4">
                          <Button type="submit" disabled={busy === "reset"} className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold disabled:opacity-60" style={ctaStyle}>
                            {busy === "reset" ? "Sending the link." : "Email me a reset link"}
                          </Button>
                          <button type="button" className={quietBtn} style={{ color: "rgba(236,235,231,0.82)" }} onClick={() => switchMode("signin")}>
                            Back to sign in
                          </button>
                        </div>
                      </form>
                    ) : null}

                    {stage === "sent" ? (
                      <div className="space-y-5">
                        <p className="max-w-[56ch] text-[16px] leading-relaxed" style={{ color: "rgba(236,235,231,0.82)" }}>
                          If an account exists for <span className="font-semibold" style={{ color: CREAM }}>{v.email}</span>, a reset
                          link is on its way. We do not say which addresses are registered. Check spam if it has not arrived in a few minutes.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                          <Button className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold" style={ctaStyle} onClick={() => setStage("confirm")}>
                            I have the link, set a new password
                          </Button>
                          <button type="button" className={quietBtn} style={{ color: "rgba(236,235,231,0.82)" }} onClick={() => setStage("request")}>
                            Use a different email
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {stage === "confirm" ? (
                      <form className="space-y-6" onSubmit={submitNewPassword} noValidate>
                        <FieldRow id="new_password" label="New password" error={errors.new_password}>
                          <Input id="new_password" type="password" autoComplete="new-password" value={v.new_password}
                            onChange={(e) => set("new_password", e.target.value)}
                            aria-invalid={!!errors.new_password} aria-describedby={errors.new_password ? "new_password-error" : undefined}
                            className={INPUT_CLASS} style={inputStyle} />
                          <RuleList value={v.new_password} />
                        </FieldRow>
                        <FieldRow id="confirm_password" label="Type it once more" error={errors.confirm_password}>
                          <Input id="confirm_password" type="password" autoComplete="new-password" value={v.confirm_password}
                            onChange={(e) => set("confirm_password", e.target.value)}
                            aria-invalid={!!errors.confirm_password} aria-describedby={errors.confirm_password ? "confirm_password-error" : undefined}
                            className={INPUT_CLASS} style={inputStyle} />
                        </FieldRow>
                        <Button type="submit" disabled={busy === "confirm"} className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold disabled:opacity-60" style={ctaStyle}>
                          {busy === "confirm" ? "Updating your password." : "Update password"}
                        </Button>
                      </form>
                    ) : null}

                    {stage === "done" ? (
                      <div className="space-y-5">
                        <CheckCircle className="h-8 w-8" aria-hidden="true" />
                        <p className="max-w-[56ch] text-[16px] leading-relaxed" style={{ color: "rgba(236,235,231,0.82)" }}>
                          Password updated. Any earlier reset links have stopped working, and other devices have been signed out.
                        </p>
                        <Button className="ss-cta ss-focus h-12 px-7 text-[16px] font-semibold" style={ctaStyle} onClick={() => switchMode("signin")}>
                          Sign in
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </section>

          {/* ---------- SIDE COLUMN ---------- */}
          <aside className="space-y-4 lg:pt-[72px]">
            <section className="p-6" style={{ borderRadius: 31, border: "1px solid rgba(24,24,26,0.14)" }}>
              <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>This week at Nalanda</h2>
              <dl className="pt-4 space-y-3 text-[16px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                {[
                  ["Assignments open", "6 across 3 courses"],
                  ["Submissions this week", "148"],
                  ["Marked and released", "92"],
                ].map(([k, val]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4">
                    <dt style={{ color: brand.neutralColor }}>{k}</dt>
                    <dd className="font-semibold">{val}</dd>
                  </div>
                ))}
              </dl>
              <Separator className="my-6" />
              <h3 className="text-[16px] font-semibold">Joining a course?</h3>
              <p className="pt-2 text-[15px] leading-relaxed" style={{ color: brand.neutralColor }}>
                Create your account first. Your instructor's join code, such as NLD-7KQ2, is entered from your dashboard.
              </p>
            </section>

            <section className="p-6" style={{ borderRadius: 31, backgroundColor: "rgba(24,24,26,0.05)", border: "1px solid rgba(24,24,26,0.1)" }}>
              <h2 className="text-[27px] leading-none" style={{ fontFamily: brand.fontHeading }}>Your data, plainly</h2>
              <ul className="pt-4 space-y-3">
                {[
                  { icon: Upload, text: "Files go to Amazon S3 in Mumbai. Nothing is copied outside India." },
                  { icon: Users, text: "Only you and the instructor who set the work can see your submission." },
                  { icon: FileText, text: "Withdraw consent or request deletion whenever you like." },
                ].map((row) => (
                  <li key={row.text} className="flex items-start gap-3 text-[15px] leading-relaxed" style={{ color: brand.neutralColor }}>
                    <row.icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{row.text}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-4 text-[15px]" style={{ color: brand.neutralColor }}>
                Notice {NOTICE_VERSION}, in force since {NOTICE_UPDATED}.
              </p>
            </section>
          </aside>
        </div>

        <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-6 text-[15px]" style={{ borderTop: "1px solid rgba(24,24,26,0.14)", color: brand.neutralColor }}>
          <p>studentms, Nalanda College of Arts and Science, Kochi.</p>
          <p>Trouble signing in? Write to r.menon@nalandacollege.edu.in</p>
        </footer>
      </div>
    </div>
  );
}
