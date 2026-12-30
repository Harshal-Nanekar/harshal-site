"use client";

import { useState } from "react";

// Interactive demo with FAKE data. Nothing here touches your real database.

type Expense = { id: number; category: string; amount: number };

const START: Expense[] = [
  { id: 1, category: "Food", amount: 4200 },
  { id: 2, category: "Rent", amount: 18000 },
  { id: 3, category: "Travel", amount: 2300 },
  { id: 4, category: "Learning", amount: 1500 },
  { id: 5, category: "Food", amount: 1800 },
];

const GOALS = [
  { title: "Ship personal dashboard", progress: 70 },
  { title: "Finish product analytics course", progress: 40 },
  { title: "Save 6 months of expenses", progress: 25 },
];

const GYM = [4, 3, 5, 2, 4, 5, 3];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Demo() {
  const [tab, setTab] = useState<"expenses" | "goals" | "gym">("expenses");
  const [items, setItems] = useState<Expense[]>(START);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const byCategory = Object.entries(
    items.reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...byCategory.map(([, v]) => v), 1);
  const total = items.reduce((s, e) => s + e.amount, 0);

  function add(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(amount);
    if (!category.trim() || !(n > 0)) return;
    setItems([...items, { id: Date.now(), category: category.trim(), amount: n }]);
    setCategory("");
    setAmount("");
  }

  const tabs = ["expenses", "goals", "gym"] as const;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-4 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1 text-sm capitalize ${
              tab === t ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "expenses" && (
        <div>
          <p className="mb-3 text-sm text-zinc-400">
            Total this month: <span className="font-semibold text-emerald-400">{inr(total)}</span>
          </p>
          <div className="mb-4 space-y-2">
            {byCategory.map(([cat, v]) => (
              <div key={cat}>
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>{cat}</span>
                  <span>{inr(v)}</span>
                </div>
                <div className="h-2 rounded bg-zinc-800">
                  <div
                    className="h-2 rounded bg-blue-500 transition-all"
                    style={{ width: `${(v / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={add} className="flex flex-wrap gap-2">
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
              className="rounded border border-zinc-700 bg-zinc-950 p-2 text-sm"
            />
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount"
              type="number"
              className="w-28 rounded border border-zinc-700 bg-zinc-950 p-2 text-sm"
            />
            <button className="rounded bg-blue-600 px-4 text-sm text-white hover:bg-blue-500">
              Add (demo)
            </button>
          </form>
        </div>
      )}

      {tab === "goals" && (
        <div className="space-y-4">
          {GOALS.map((g) => (
            <div key={g.title}>
              <div className="flex justify-between text-sm">
                <span>{g.title}</span>
                <span className="text-zinc-400">{g.progress}%</span>
              </div>
              <div className="mt-1 h-2 rounded bg-zinc-800">
                <div className="h-2 rounded bg-emerald-500" style={{ width: `${g.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "gym" && (
        <div>
          <p className="mb-3 text-sm text-zinc-400">Sessions per week, last 7 weeks</p>
          <div className="flex h-32 items-end gap-2">
            {GYM.map((n, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t bg-blue-500" style={{ height: `${n * 20}%` }} />
                <span className="text-xs text-zinc-500">W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="mt-4 text-xs text-zinc-500">Sample data only. The real dashboard is private.</p>
    </div>
  );
}
