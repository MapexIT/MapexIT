/** Everything that is likely to change lives here: links, contact details and product copy. */

export const site = {
  github: "https://github.com/MapexIT",
  /** Set a public address to show an email button in the contact section. */
  email: "",
};

export type ProductId = "kernova" | "pageharbor" | "ade" | "clipforge";

export const products: Record<ProductId, { name: string; kind: "saas" | "open"; short: string; logo: string }> = {
  kernova: { name: "Kernova", kind: "saas", short: "IT courses", logo: `${import.meta.env.BASE_URL}logos/kernova.svg` },
  pageharbor: { name: "PageHarbor", kind: "saas", short: "Managed websites", logo: `${import.meta.env.BASE_URL}logos/pageharbor.svg` },
  ade: { name: "ADE", kind: "open", short: "Coding agent cockpit", logo: `${import.meta.env.BASE_URL}logos/ade.svg` },
  clipforge: { name: "ClipForge Studio", kind: "open", short: "Content production", logo: `${import.meta.env.BASE_URL}logos/clipforge.svg` },
};

export const openSource = [
  {
    id: "ade" as const,
    tagline: "Put several coding agents to work and keep the final say.",
    body: "ADE is a desktop app for running Codex, Claude Code, OpenCode and Gemini CLI side by side. It gives each agent a separate copy of your repository, brings their questions to one inbox and lets nothing reach your branch until you land it.",
    features: [
      ["Separate worktrees", "Every session has its own Git branch, with a checkpoint after each turn that you can go back to."],
      ["One inbox for approvals", "Questions and permission requests from all your agents wait in a single list."],
      ["Review built for agents", "Comment on a line to send it back, see which turn wrote it, then commit or open a pull request."],
      ["Workflows on a canvas", "Connect agents, commands, checks and approval gates, with budgets and stop rules."],
      ["Smart terminals", "Output is grouped by command. When one fails, hand it to an agent with the error attached."],
      ["Private by default", "History stays on your machine. ADE has no telemetry and never handles agent credentials."],
    ],
    facts: [
      ["Licence", "MIT"],
      ["Platforms", "Windows and Linux"],
      ["Built with", "Electron, TypeScript, React, SQLite"],
      ["You need", "Node.js 24, pnpm 10, Git"],
      ["Status", "Version 0.1.0, built from source"],
    ],
    commands: ["git clone https://github.com/MapexIT/ADE.git", "cd ADE", "pnpm install", "pnpm dev"],
    commandsTitle: "Run ADE from source",
    repo: "https://github.com/MapexIT/ADE",
    repoPrivate: false,
  },
  {
    id: "clipforge" as const,
    tagline: "A content studio that runs on your own computer.",
    body: "ClipForge Studio takes a post from first idea to scheduled slot, for YouTube, Facebook, Instagram and TikTok. Work in the desktop app, a full-screen terminal or the command line. All three share the same projects.",
    features: [
      ["Plans with sources", "Turn research, articles or audience questions into dated scripts that keep their references."],
      ["Your choice of video model", "Connect a hosted provider or your own ComfyUI server."],
      ["Clip and subtitle tools", "Cut highlights from a longer video, reframe them for each format and edit the captions."],
      ["Approval for each version", "An edit after approval sends the post back to review."],
      ["Separate brand accounts", "Each brand has its own plans, media, budgets and publishing history."],
      ["Safe to explore", "Demo mode works offline. Spending and publishing stay off until you enable them."],
    ],
    facts: [
      ["Licence", "MIT"],
      ["Platforms", "Windows 11 and Fedora Linux"],
      ["Built with", "Python, Electron, React, FFmpeg, SQLite"],
      ["You need", "Python 3.12, uv, Node.js 22+, pnpm, FFmpeg"],
      ["Status", "Tested offline, live publishing not yet validated"],
    ],
    commands: ["git clone https://github.com/MapexIT/ContentGeneration.git", "cd ContentGeneration", "uv sync --frozen", "pnpm install --frozen-lockfile", "pnpm build", "pnpm desktop"],
    commandsTitle: "Run ClipForge Studio from source",
    repo: "https://github.com/MapexIT/ContentGeneration",
    /** Set to false once the repository is public: this removes the note under the button. */
    repoPrivate: true,
  },
];

export const faqs = [
  ["Which products are free?", "ADE and ClipForge Studio are open source under the MIT licence, so you can use, change and share them at no cost. The coding agents and media providers you connect to them may charge you separately."],
  ["Can I take a Kernova course today?", "Not yet. Kernova has not been published. When it opens, you will buy courses one at a time and keep lifetime access. Get in touch if you would like to hear about the launch."],
  ["Can I use PageHarbor today?", "Yes. PageHarbor is published. Get in touch and we will help you choose between the Builder plan on its own and Builder with managed hosting."],
  ["Do I need to code to use PageHarbor?", "No. You describe the change you want in ordinary language, check it in a private preview and publish when you are happy with it."],
  ["Can I contribute to the open source projects?", "Yes. Both are on GitHub, where you can open an issue or a pull request. The ClipForge Studio repository is still private, so for now you need to be given access."],
] as const;
