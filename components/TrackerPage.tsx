import { createClient } from "@/lib/supabase/server";
import { addRow, deleteRow } from "@/lib/actions";
import { TRACKERS, inr, type Field } from "@/lib/trackers";

const today = () => new Date().toISOString().slice(0, 10);

const inputClass =
  "w-full rounded border border-zinc-700 bg-zinc-900 p-2 text-sm text-zinc-100";

function FieldInput({ f }: { f: Field }) {
  if (f.type === "select") {
    return (
      <select name={f.name} required={f.required} className={inputClass}>
        {f.options!.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    );
  }
  if (f.type === "textarea") {
    return <textarea name={f.name} rows={2} className={inputClass} />;
  }
  return (
    <input
      name={f.name}
      type={f.type}
      step={f.step}
      required={f.required}
      defaultValue={f.type === "date" && f.defaultToday ? today() : undefined}
      className={inputClass}
    />
  );
}

function show(f: Field, value: unknown) {
  if (value === null || value === undefined || value === "") return "-";
  if (f.money) return inr(Number(value));
  return String(value);
}

// A reusable page: summary line, "add" form, and a table with delete buttons.
export default async function TrackerPage({ trackerKey }: { trackerKey: string }) {
  const tracker = TRACKERS[trackerKey];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from(tracker.table)
    .select("*")
    .order(tracker.orderBy, { ascending: false })
    .limit(200);
  const rows = (data ?? []) as Record<string, unknown>[];

  return (
    <div>
      <h1 className="text-2xl font-bold">{tracker.title}</h1>
      <p className="mb-1 text-sm text-zinc-400">{tracker.hint}</p>
      {error ? (
        <p className="my-3 rounded border border-red-700 bg-red-950 p-3 text-sm text-red-200">
          Could not load data: {error.message}. Did you run supabase/schema.sql?
        </p>
      ) : (
        tracker.summary && (
          <p className="mb-4 font-medium text-emerald-400">{tracker.summary(rows)}</p>
        )
      )}

      <form
        action={addRow.bind(null, tracker.table)}
        className="mb-6 grid gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {tracker.fields.map((f) => (
          <label key={f.name} className="text-xs text-zinc-400">
            {f.label}
            <FieldInput f={f} />
          </label>
        ))}
        <div className="flex items-end">
          <button className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500">
            Add
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-zinc-500">
            <tr>
              {tracker.fields.map((f) => (
                <th key={f.name} className="px-2 py-2">
                  {f.label}
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={String(r.id)} className="border-t border-zinc-800">
                {tracker.fields.map((f) => (
                  <td key={f.name} className="px-2 py-2 align-top">
                    {show(f, r[f.name])}
                  </td>
                ))}
                <td className="px-2 py-2 text-right">
                  <form action={deleteRow.bind(null, tracker.table, String(r.id))}>
                    <button className="text-xs text-red-400 hover:underline">
                      Delete
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {rows.length === 0 && !error && (
              <tr>
                <td colSpan={tracker.fields.length + 1} className="px-2 py-6 text-zinc-500">
                  Nothing here yet. Add your first entry above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
