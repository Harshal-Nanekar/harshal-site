"use server";

import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase/server";

export type ReviewState = { text?: string; error?: string };

// Reads the last 30 days of your data and asks Claude for a review.
// Needs ANTHROPIC_API_KEY in .env.local (and in Netlify). API use is billed separately.
export async function generateReview(
  _prev: ReviewState,
  _formData: FormData
): Promise<ReviewState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.email !== process.env.OWNER_EMAIL) {
    return { error: "Not allowed." };
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return {
      error:
        "ANTHROPIC_API_KEY is not set. Create a key in the Claude Console, add it to .env.local, and restart.",
    };
  }

  const since = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const [expenses, income, gym, family, goals, learning, books] = await Promise.all([
    supabase.from("expenses").select("spent_on, category, amount").gte("spent_on", since),
    supabase.from("income_entries").select("entry_on, kind, amount").gte("entry_on", since),
    supabase.from("gym_logs").select("logged_on, workout, duration_min").gte("logged_on", since),
    supabase.from("family_log").select("logged_on, activity, minutes").gte("logged_on", since),
    supabase.from("goals").select("horizon, title, status, progress, target_date"),
    supabase.from("learning").select("title, kind, status, progress"),
    supabase.from("books").select("title, status, pages_read, pages_total"),
  ]);

  const data = {
    last_30_days_since: since,
    expenses_inr: expenses.data,
    income_savings_inr: income.data,
    gym: gym.data,
    family_time: family.data,
    goals: goals.data,
    learning: learning.data,
    books: books.data,
  };

  try {
    const client = new Anthropic();
    const msg = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 1200,
      messages: [
        {
          role: "user",
          content:
            "You are my personal coach. Here is my personal tracking data as JSON (amounts in INR). " +
            "Give: 1) a 3-line summary of the month, 2) top spending categories and one unusual thing, " +
            "3) my savings rate if income is present, 4) gym and family-time consistency, " +
            "5) progress on goals and learning, 6) exactly three concrete actions for next week. " +
            "Be specific and honest, and say clearly where data is missing.\n\n" +
            JSON.stringify(data),
        },
      ],
    });
    const text = msg.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("\n");
    return { text };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Claude request failed." };
  }
}
