"use client";

import { useActionState } from "react";
import { generateReview, type ReviewState } from "@/lib/review-action";

export default function ReviewClient() {
  const [state, formAction, pending] = useActionState<ReviewState, FormData>(
    generateReview,
    {}
  );

  return (
    <div>
      <form action={formAction}>
        <button
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {pending ? "Thinking..." : "Generate my 30-day review"}
        </button>
      </form>
      {state.error && (
        <p className="mt-4 rounded border border-red-700 bg-red-950 p-3 text-sm text-red-200">
          {state.error}
        </p>
      )}
      {state.text && (
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 font-sans text-sm leading-relaxed">
          {state.text}
        </pre>
      )}
    </div>
  );
}
