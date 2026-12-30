import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/expenses", label: "Expenses" },
  { href: "/dashboard/income", label: "Income" },
  { href: "/dashboard/goals", label: "Goals" },
  { href: "/dashboard/gym", label: "Gym" },
  { href: "/dashboard/books", label: "Books" },
  { href: "/dashboard/learning", label: "Learning" },
  { href: "/dashboard/family", label: "Family" },
  { href: "/dashboard/stocks", label: "Stocks" },
  { href: "/dashboard/review", label: "AI review" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The lock: not logged in, or not the owner -> sent to login. Page is never rendered.
  if (!user || user.email !== process.env.OWNER_EMAIL) {
    redirect("/login");
  }

  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-semibold">
            Harshal&apos;s Dashboard
          </Link>
          <form action={signOut}>
            <button className="rounded bg-zinc-800 px-3 py-1 text-sm hover:bg-zinc-700">
              Sign out
            </button>
          </form>
        </div>
        <nav className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-400">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
