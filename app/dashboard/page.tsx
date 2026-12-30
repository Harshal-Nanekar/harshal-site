import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { inr } from "@/lib/trackers";

function Card({
  title,
  value,
  sub,
  href,
}: {
  title: string;
  value: string;
  sub?: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-zinc-600"
    >
      <div className="text-xs uppercase text-zinc-500">{title}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
      {sub && <div className="text-sm text-zinc-400">{sub}</div>}
    </Link>
  );
}

const sum = (rows: { amount: unknown }[] | null) =>
  (rows ?? []).reduce((s, r) => s + Number(r.amount), 0);

export default async function Overview() {
  const supabase = await createClient();
  const monthStart = new Date().toISOString().slice(0, 7) + "-01";

  const [exp, inc, gym, family, books, goals, learning] = await Promise.all([
    supabase.from("expenses").select("amount").gte("spent_on", monthStart),
    supabase.from("income_entries").select("amount, kind").gte("entry_on", monthStart),
    supabase.from("gym_logs").select("id").gte("logged_on", monthStart),
    supabase.from("family_log").select("minutes").gte("logged_on", monthStart),
    supabase.from("books").select("status"),
    supabase.from("goals").select("status, horizon"),
    supabase.from("learning").select("status"),
  ]);

  const spent = sum(exp.data);
  const income = sum((inc.data ?? []).filter((r) => r.kind === "income"));
  const saved = sum((inc.data ?? []).filter((r) => r.kind !== "income"));
  const familyHours = Math.round(
    (family.data ?? []).reduce((s, r) => s + Number(r.minutes ?? 0), 0) / 60
  );
  const goalsDone = (goals.data ?? []).filter((g) => g.status === "done").length;

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold">This month</h1>
      <p className="mb-6 text-sm text-zinc-400">
        Numbers since {monthStart}. Click a card to open its tracker.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Spent" value={inr(spent)} href="/dashboard/expenses" />
        <Card
          title="Income"
          value={inr(income)}
          sub={income > 0 ? `Saved/invested ${inr(saved)}` : "Add income to see savings rate"}
          href="/dashboard/income"
        />
        <Card title="Gym sessions" value={String(gym.data?.length ?? 0)} href="/dashboard/gym" />
        <Card title="Family time" value={`${familyHours} h`} href="/dashboard/family" />
        <Card
          title="Books"
          value={`${(books.data ?? []).filter((b) => b.status === "done").length} done`}
          sub={`${(books.data ?? []).filter((b) => b.status === "reading").length} reading`}
          href="/dashboard/books"
        />
        <Card
          title="Goals"
          value={`${goalsDone}/${goals.data?.length ?? 0}`}
          sub="completed"
          href="/dashboard/goals"
        />
        <Card
          title="Learning"
          value={`${(learning.data ?? []).filter((l) => l.status === "done").length} done`}
          sub={`${(learning.data ?? []).filter((l) => l.status === "doing").length} in progress`}
          href="/dashboard/learning"
        />
        <Card title="AI review" value="Run" sub="Get a summary and next steps" href="/dashboard/review" />
      </div>
    </div>
  );
}
