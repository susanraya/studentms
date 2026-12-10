import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[15px] text-red-600",
    "field": "flex flex-col gap-2",
    "form": "flex flex-col gap-7 px-7",
    "input": "h-[44px] w-full px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "label": "text-[15px] text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    "link": "text-[15px] text-[var(--brand-accent)] underline underline-offset-4 transition-colors duration-450 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "notice": "text-[15px] text-[var(--brand-fg-muted)] text-center pt-4 px-7",
    "root": "w-full max-w-[480px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[99px] p-7 font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)] shadow-[rgba(0,0,0,0.55)_0px_40px_70px_-30px]",
    "sso": "flex flex-col gap-3 pt-7 px-7",
    "ssoButton": "h-[44px] w-full px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "submit": "h-[44px] w-full px-7 rounded-[99px] bg-[var(--brand-primary)] text-[var(--brand-bg)] text-[16px] font-[family-name:var(--brand-font-body)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "title": "text-[30px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)] text-center mb-7"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-4 pt-7 px-7 border-t border-[var(--brand-border)]",
    "checkbox": "h-4 w-4 rounded-[4px] bg-[var(--brand-bg)] border border-[var(--brand-border)] accent-[var(--brand-primary)] transition-all duration-450 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "error": "text-[15px] text-red-600",
    "field": "flex flex-col gap-2 mb-7 px-7",
    "input": "h-[44px] w-full px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "label": "text-[15px] text-[var(--brand-fg-muted)]",
    "notice": "text-[15px] text-[var(--brand-fg-muted)] px-7 pt-4",
    "root": "w-full max-w-[1560px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[99px] p-7 font-[family-name:var(--brand-font-body)] text-[16px] text-[var(--brand-fg)] shadow-[rgba(0,0,0,0.6)_0px_10px_22px_-14px]",
    "select": "h-[44px] w-full px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "submit": "h-[44px] px-7 rounded-[99px] bg-[var(--brand-primary)] text-[var(--brand-bg)] text-[16px] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "textarea": "w-full min-h-[120px] px-7 py-4 rounded-[31px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none"
  },
  "DataList": {
    "action": "h-[36px] px-7 rounded-[99px] bg-[var(--brand-primary)] text-[var(--brand-bg)] text-[15px] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] motion-reduce:transition-none",
    "badge": "inline-flex items-center px-4 py-1 rounded-[99px] bg-[var(--brand-accent)] text-[var(--brand-bg)] text-[9px]",
    "empty": "col-span-full p-7 text-center text-[16px] text-[var(--brand-fg-muted)] rounded-[99px] border border-[var(--brand-border)] bg-[var(--brand-surface)]",
    "error": "col-span-full p-7 text-center text-[16px] text-red-600",
    "image": "w-full h-[160px] object-cover rounded-[50px] bg-[var(--brand-bg)]",
    "item": "flex flex-col gap-3 p-7 rounded-[99px] bg-[var(--brand-surface)] border border-[var(--brand-border)] shadow-[rgba(0,0,0,0.6)_0px_10px_22px_-14px] transition-all duration-700 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "itemMeta": "text-[9px] uppercase tracking-wide text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[16px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[27px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)]",
    "list": "grid grid-cols-1 md:grid-cols-3 gap-7",
    "root": "w-full max-w-[1560px] mx-auto font-[family-name:var(--brand-font-body)] text-[16px] text-[var(--brand-fg)] p-7",
    "search": "w-full h-[44px] px-7 mb-7 rounded-[99px] bg-[var(--brand-surface)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "skeleton": "h-[160px] w-full rounded-[99px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-7 py-4 text-[16px] text-[var(--brand-fg)] align-middle",
    "empty": "px-7 py-7 text-center text-[16px] text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    "error": "px-7 py-4 text-[16px] text-red-600",
    "filter": "h-[44px] px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "head": "bg-[var(--brand-bg)]",
    "headCell": "text-left px-7 py-4 text-[15px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg-muted)] border-b border-[var(--brand-border)]",
    "pageButton": "h-[36px] min-w-[36px] px-4 rounded-[99px] text-[15px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] transition-all duration-450 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "pagination": "flex items-center justify-end gap-3 pt-7 px-7",
    "root": "w-full max-w-[1560px] mx-auto bg-[var(--brand-surface)] text-[var(--brand-fg)] rounded-[99px] border border-[var(--brand-border)] p-7 font-[family-name:var(--brand-font-body)] text-[16px] shadow-[rgba(0,0,0,0.6)_0px_10px_22px_-14px]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-450 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "search": "flex-1 min-w-[240px] h-[44px] px-7 rounded-[99px] bg-[var(--brand-bg)] text-[16px] text-[var(--brand-fg)] border border-[var(--brand-border)] outline-none transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1.3)] hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] motion-reduce:transition-none",
    "skeleton": "h-4 w-full rounded-[99px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-[16px] text-[var(--brand-fg)]",
    "toolbar": "flex flex-wrap items-center gap-4 mb-7 px-7"
  }
};
