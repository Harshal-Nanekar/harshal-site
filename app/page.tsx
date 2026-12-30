import type { Metadata } from "next";
import Link from "next/link";
import Demo from "@/components/Demo";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: `${profile.name} | Product, Customer Success, Engineering`,
  description: profile.tagline,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
        <span className="font-semibold">{profile.name}</span>
        <nav className="flex gap-5 text-sm text-zinc-400">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#demo" className="hover:text-white">Live demo</a>
          <Link href="/login" className="hover:text-white">Login</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        <section className="py-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-zinc-400">{profile.tagline}</p>
          <div className="mt-6 flex gap-3">
            {profile.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-4 py-1 text-sm hover:border-zinc-400"
              >
                {l.label}
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="py-10">
          <h2 className="mb-3 text-2xl font-semibold">About</h2>
          {profile.about.map((p) => (
            <p key={p} className="mb-3 max-w-2xl text-zinc-300">{p}</p>
          ))}
        </section>

        <section id="skills" className="py-10">
          <h2 className="mb-4 text-2xl font-semibold">Skills</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(profile.skills).map(([group, items]) => (
              <div key={group} className="rounded-lg border border-zinc-800 p-4">
                <h3 className="mb-2 font-medium">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-10">
          <h2 className="mb-4 text-2xl font-semibold">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.projects.map((p) => (
              <div key={p.title} className="rounded-lg border border-zinc-800 p-4">
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{p.text}</p>
                <p className="mt-2 text-xs text-blue-400">{p.stack}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="demo" className="py-10">
          <h2 className="mb-1 text-2xl font-semibold">Live demo</h2>
          <p className="mb-4 text-sm text-zinc-400">
            A working preview of my private dashboard, running on sample data. Try adding an expense.
          </p>
          <Demo />
        </section>
      </main>

      <footer className="mx-auto max-w-4xl px-6 py-10 text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
