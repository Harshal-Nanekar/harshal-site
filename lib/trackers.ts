// One config object per tracker. Adding a new tracker = add an entry here,
// add a table in supabase/schema.sql, and add a 5-line page under app/dashboard/.

export type Field = {
  name: string;
  label: string;
  type: "text" | "number" | "date" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  step?: string;
  money?: boolean;
  defaultToday?: boolean;
};

export type Row = Record<string, unknown>;

export type Tracker = {
  table: string;
  path: string; // URL segment under /dashboard
  title: string;
  hint: string;
  orderBy: string;
  fields: Field[];
  summary?: (rows: Row[]) => string;
};

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

const sum = (rows: Row[], key: string) =>
  rows.reduce((s, r) => s + Number(r[key] ?? 0), 0);

export const TRACKERS: Record<string, Tracker> = {
  expenses: {
    table: "expenses",
    path: "expenses",
    title: "Expenses",
    hint: "Log every spend. Categories like Food, Rent, Travel, Bills.",
    orderBy: "spent_on",
    fields: [
      { name: "spent_on", label: "Date", type: "date", defaultToday: true },
      { name: "category", label: "Category", type: "text", required: true },
      { name: "amount", label: "Amount", type: "number", step: "0.01", required: true, money: true },
      { name: "note", label: "Note", type: "text" },
    ],
    summary: (rows) => `Total shown: ${inr(sum(rows, "amount"))}`,
  },
  income_entries: {
    table: "income_entries",
    path: "income",
    title: "Income & savings",
    hint: "Record income, what you saved, and what you invested.",
    orderBy: "entry_on",
    fields: [
      { name: "entry_on", label: "Date", type: "date", defaultToday: true },
      { name: "source", label: "Source / where", type: "text", required: true },
      { name: "kind", label: "Type", type: "select", options: ["income", "saving", "investment"], required: true },
      { name: "amount", label: "Amount", type: "number", step: "0.01", required: true, money: true },
    ],
    summary: (rows) => {
      const by = (k: string) =>
        sum(rows.filter((r) => r.kind === k), "amount");
      const inc = by("income");
      const sav = by("saving") + by("investment");
      const rate = inc > 0 ? Math.round((sav / inc) * 100) : 0;
      return `Income ${inr(inc)} · Saved/invested ${inr(sav)} · Savings rate ${rate}%`;
    },
  },
  goals: {
    table: "goals",
    path: "goals",
    title: "Goals & plans",
    hint: "5-year vision, 1-year plan and quarterly steps. Write HOW you will achieve each one.",
    orderBy: "created_at",
    fields: [
      { name: "horizon", label: "Horizon", type: "select", options: ["5y", "1y", "quarter"], required: true },
      { name: "title", label: "Goal", type: "text", required: true },
      { name: "plan", label: "How I will achieve it", type: "textarea" },
      { name: "target_date", label: "Target date", type: "date" },
      { name: "status", label: "Status", type: "select", options: ["todo", "doing", "done"], required: true },
      { name: "progress", label: "Progress %", type: "number", step: "1" },
    ],
    summary: (rows) =>
      `${rows.filter((r) => r.status === "done").length} of ${rows.length} goals done`,
  },
  gym_logs: {
    table: "gym_logs",
    path: "gym",
    title: "Gym",
    hint: "One line per workout.",
    orderBy: "logged_on",
    fields: [
      { name: "logged_on", label: "Date", type: "date", defaultToday: true },
      { name: "workout", label: "Workout", type: "text", required: true },
      { name: "duration_min", label: "Minutes", type: "number", step: "1" },
      { name: "notes", label: "Notes", type: "text" },
    ],
    summary: (rows) => `${rows.length} sessions logged · ${sum(rows, "duration_min")} minutes total`,
  },
  books: {
    table: "books",
    path: "books",
    title: "Books",
    hint: "Track what you read and how far you are.",
    orderBy: "created_at",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "author", label: "Author", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["to_read", "reading", "done"], required: true },
      { name: "pages_total", label: "Total pages", type: "number", step: "1" },
      { name: "pages_read", label: "Pages read", type: "number", step: "1" },
    ],
    summary: (rows) =>
      `${rows.filter((r) => r.status === "done").length} finished · ${rows.filter((r) => r.status === "reading").length} in progress`,
  },
  learning: {
    table: "learning",
    path: "learning",
    title: "Learning & courses",
    hint: "Courses, skills and certifications, plus what you learned.",
    orderBy: "created_at",
    fields: [
      { name: "title", label: "What", type: "text", required: true },
      { name: "kind", label: "Kind", type: "select", options: ["course", "skill", "certification", "article"], required: true },
      { name: "platform", label: "Platform", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["todo", "doing", "done"], required: true },
      { name: "progress", label: "Progress %", type: "number", step: "1" },
      { name: "notes", label: "Key learnings", type: "textarea" },
    ],
    summary: (rows) =>
      `${rows.filter((r) => r.status === "done").length} completed · ${rows.filter((r) => r.status === "doing").length} in progress`,
  },
  family_log: {
    table: "family_log",
    path: "family",
    title: "Family time",
    hint: "Protect it: log what you did together.",
    orderBy: "logged_on",
    fields: [
      { name: "logged_on", label: "Date", type: "date", defaultToday: true },
      { name: "activity", label: "Activity", type: "text", required: true },
      { name: "minutes", label: "Minutes", type: "number", step: "1" },
      { name: "notes", label: "Notes", type: "text" },
    ],
    summary: (rows) => `${rows.length} moments · ${Math.round(sum(rows, "minutes") / 60)} hours together`,
  },
  holdings: {
    table: "holdings",
    path: "stocks",
    title: "Stocks & holdings",
    hint: "Your positions at cost. Live prices can be added later.",
    orderBy: "created_at",
    fields: [
      { name: "symbol", label: "Symbol", type: "text", required: true },
      { name: "qty", label: "Quantity", type: "number", step: "0.0001", required: true },
      { name: "avg_price", label: "Avg buy price", type: "number", step: "0.01", required: true, money: true },
      { name: "notes", label: "Notes", type: "text" },
    ],
    summary: (rows) =>
      `Invested at cost: ${inr(rows.reduce((s, r) => s + Number(r.qty ?? 0) * Number(r.avg_price ?? 0), 0))}`,
  },
};
