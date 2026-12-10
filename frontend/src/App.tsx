import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import Auth from "@/screens/Auth";
import InstructorDashboard from "@/screens/InstructorDashboard";
import Assignment from "@/screens/Assignment";
import StudentDashboard from "@/screens/StudentDashboard";
import StudentAssignment from "@/screens/StudentAssignment";
import Account from "@/screens/Account";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

export default function App() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"studentms"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/auth" className={navLinkClass}>
            {"Sign in & sign up"}
          </NavLink>
          <NavLink to="/instructor-dashboard" className={navLinkClass}>
            {"Instructor dashboard"}
          </NavLink>
          <NavLink to="/assignment" className={navLinkClass}>
            {"Assignment workspace"}
          </NavLink>
          <NavLink to="/student-dashboard" className={navLinkClass}>
            {"Student dashboard"}
          </NavLink>
          <NavLink to="/student-assignment" className={navLinkClass}>
            {"Assignment & submission"}
          </NavLink>
          <NavLink to="/account" className={navLinkClass}>
            {"Account & privacy"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/instructor-dashboard" element={<InstructorDashboard />} />
          <Route path="/assignment" element={<Assignment />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/student-assignment" element={<StudentAssignment />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </main>
    </div>
  );
}
