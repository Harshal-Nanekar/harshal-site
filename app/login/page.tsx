import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error: urlError } = await searchParams;

  async function login(formData: FormData) {
    "use server";
    const supabase = await createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    });
    if (authError) redirect("/login?error=1");
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-zinc-950 p-6 text-zinc-100">
      <div className="mx-auto mt-24 max-w-sm">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>
        {urlError && (
          <p className="mb-2 text-red-400">Invalid email or password.</p>
        )}
        <form action={login} className="flex flex-col gap-3">
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="rounded border border-zinc-700 bg-zinc-900 p-2"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="rounded border border-zinc-700 bg-zinc-900 p-2"
          />
          <button className="rounded bg-blue-600 p-2 text-white hover:bg-blue-500">
            Sign in
          </button>
        </form>
      </div>
    </main>
  );
}
