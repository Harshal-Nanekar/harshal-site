// EDIT THIS FILE to change what visitors see on harshalnanekar.in.
// Replace every line marked CHANGE ME with your real details.

export const profile = {
  name: "Harshal Nanekar",
  tagline: "Building at the intersection of product, customer success and engineering.", // CHANGE ME
  about: [
    "I work across product, customers and code, and I use AI every day to move faster and learn in public.", // CHANGE ME
    "This site is my live workspace: the dashboard behind the login tracks my goals, learning, health and finances, and the demo below shows how it works with sample data.", // CHANGE ME
  ],
  skills: {
    Product: ["Roadmapping", "Prioritization", "User research", "PRDs"], // CHANGE ME
    "Customer success": ["Onboarding", "Account health", "Retention", "Support operations"], // CHANGE ME
    Engineering: ["TypeScript", "Next.js", "SQL / Postgres", "Supabase", "Git"], // CHANGE ME
    AI: ["Prompting", "Claude API", "Automation workflows"], // CHANGE ME
  } as Record<string, string[]>,
  projects: [
    {
      title: "Personal operating system (this site)",
      text: "A private dashboard for goals, money, gym, reading and learning, with row-level security and an AI monthly review.",
      stack: "Next.js, Supabase, Netlify, Claude API",
    },
    // CHANGE ME: add your real projects here
    {
      title: "Add your next project",
      text: "Describe the problem, what you built, and the result.",
      stack: "Your stack",
    },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/Harshal-Nanekar" },
    // CHANGE ME: add LinkedIn, email, resume link
  ],
};
