"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TRACKERS } from "@/lib/trackers";

// Every server action re-checks who is calling. Never trust the browser.
async function requireOwner() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.email !== process.env.OWNER_EMAIL) {
    throw new Error("Not allowed");
  }
  return supabase;
}

export async function addRow(table: string, formData: FormData) {
  const tracker = TRACKERS[table]; // only tables listed in lib/trackers.ts are allowed
  if (!tracker) throw new Error("Unknown tracker");
  const supabase = await requireOwner();

  const row: Record<string, string | number> = {};
  for (const f of tracker.fields) {
    const raw = String(formData.get(f.name) ?? "").trim();
    if (raw === "") {
      if (f.required) throw new Error(`${f.label} is required`);
      continue; // leave empty so the database default applies
    }
    if (f.type === "number") {
      const n = Number(raw);
      if (Number.isNaN(n)) throw new Error(`${f.label} must be a number`);
      row[f.name] = n;
    } else {
      row[f.name] = raw;
    }
  }

  const { error } = await supabase.from(table).insert(row);
  if (error) throw new Error(error.message);

  revalidatePath(`/dashboard/${tracker.path}`);
  revalidatePath("/dashboard");
}

export async function deleteRow(table: string, id: string) {
  const tracker = TRACKERS[table];
  if (!tracker) throw new Error("Unknown tracker");
  const supabase = await requireOwner();

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/dashboard/${tracker.path}`);
  revalidatePath("/dashboard");
}
