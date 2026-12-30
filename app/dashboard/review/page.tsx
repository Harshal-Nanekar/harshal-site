import ReviewClient from "@/components/ReviewClient";

export default function ReviewPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">AI review</h1>
      <p className="mb-4 text-sm text-zinc-400">
        Sends your last 30 days of tracked data to Claude and returns a summary
        with next actions. Uses the Claude API, which is billed per use.
      </p>
      <ReviewClient />
    </div>
  );
}
