import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { products } from "../content";

/* ---------- Kernova: answer the last question to unlock the certificate ---------- */

const answers = [
  ["Retry straight away until it works", "Not quite. Instant retries add load to a service that is already struggling."],
  ["Wait a little longer between each retry", "Correct. Growing pauses give the service room to recover."],
  ["Remove the timeout", "Not quite. Without a timeout, every request waiting on the slow service gets stuck too."],
] as const;

export function KernovaDemo() {
  const [picked, setPicked] = useState<number | null>(null);
  const passed = picked === 1;
  return (
    <div className="stage kernova-stage">
      <div className="course">
        <div className="course-head"><strong>Designing for Failure</strong><span>{passed ? "Complete" : "Final question"}</span></div>
        <div className="bar"><i style={{ transform: `scaleX(${passed ? 1 : 0.9})` }} /></div>
        <fieldset>
          <legend>A service you depend on starts timing out. What should your code do?</legend>
          {answers.map(([text], i) => (
            <button key={text} type="button" aria-pressed={picked === i} className={i === 1 ? "right" : "wrong"} onClick={() => setPicked(i)}>
              {text}
            </button>
          ))}
        </fieldset>
        <p className="feedback" role="status">{picked === null ? "Choose an answer." : answers[picked][1]}</p>
      </div>
      <div className="certificate" data-on={passed}>
        <img src={products.kernova.logo} alt="" width="36" height="36" />
        <span><strong>Certificate of completion</strong>{passed ? "Signed by MapexIT and ready to share" : "Unlocks when you pass"}</span>
      </div>
      <p className="stage-note">Sample question, written for this page.</p>
    </div>
  );
}

/* ---------- PageHarbor: ask for changes ---------- */

const edits = [
  ["warm", "Make the colours warmer"],
  ["big", "Give the headline more presence"],
  ["hours", "Add our opening hours"],
] as const;

export function PageHarborDemo() {
  const [applied, setApplied] = useState<string[]>([]);
  const toggle = (id: string) => setApplied((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
  return (
    <div className="stage harbor-stage">
      <div className={`mini-site ${applied.join(" ")}`} aria-hidden="true">
        <div className="mini-nav"><b>Sunday Table</b><span>Menu</span><span>Visit</span></div>
        <p className="mini-title"><span>Good mornings start here.</span></p>
        <p className="mini-text">Fresh bread, slow coffee and a table by the window.</p>
        <div className="mini-hours"><div><p>Open Tuesday to Sunday, 8:00 to 15:00</p></div></div>
      </div>
      <fieldset className="asks">
        <legend>Try asking for a change</legend>
        {edits.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={applied.includes(id)} onClick={() => toggle(id)}>{label}</button>
        ))}
      </fieldset>
      <p className="stage-note">Illustration of the editor, using an example café.</p>
    </div>
  );
}

/* ---------- ADE: three agents, one person in charge ---------- */

type State = "working" | "asking" | "stopped" | "ready" | "landed";
const start: { agent: string; task: string; ask: string; diff: string; state: State }[] = [
  { agent: "Claude Code", task: "Export reports to CSV", ask: "pnpm test", diff: "3 files, +48 −12", state: "asking" },
  { agent: "Codex", task: "Fix the login redirect", ask: "git fetch", diff: "2 files, +9 −4", state: "ready" },
  { agent: "OpenCode", task: "Update the API docs", ask: "pnpm docs:build", diff: "5 files, +120 −31", state: "working" },
];
const words: Record<State, string> = {
  working: "Working", asking: "Needs you", stopped: "Stopped", ready: "Ready for review", landed: "Landed",
};

export function AdeDemo() {
  const [sessions, setSessions] = useState(start.map((s) => ({ ...s, asked: s.state !== "working" })));
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const set = (i: number, state: State) => setSessions((all) => all.map((s, n) => (n === i ? { ...s, state } : s)));

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.4 });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const busy = sessions.map((s) => (s.state === "working" ? 1 : 0)).join("");
  useEffect(() => {
    if (!seen || !busy.includes("1")) return;
    const timer = window.setTimeout(
      () => setSessions((all) => all.map((s) => (s.state !== "working" ? s : s.asked ? { ...s, state: "ready" } : { ...s, asked: true, state: "asking" }))),
      2600,
    );
    return () => window.clearTimeout(timer);
  }, [busy, seen]);

  const waiting = sessions.filter((s) => s.state === "asking" || s.state === "ready").length;
  const finished = sessions.every((s) => s.state === "landed" || s.state === "stopped");
  return (
    <div className="window ade-window" ref={box}>
      <div className="window-bar">
        <strong>Sessions</strong>
        <span role="status">{finished ? "All done" : waiting ? `${waiting} waiting for you` : "Agents are working"}</span>
        <button type="button" onClick={() => setSessions(start.map((s) => ({ ...s, asked: s.state !== "working" })))}>Start over</button>
      </div>
      <ul className="sessions">
        {sessions.map((s, i) => (
          <li key={s.agent} data-state={s.state}>
            <div className="session-head"><span>{s.agent}</span><b>{words[s.state]}</b></div>
            <h4>{s.task}</h4>
            <div className="session-body" key={s.state}>
              {s.state === "working" && <><p>Editing files in its own worktree</p><div className="work" data-run={seen}><i /></div></>}
              {s.state === "asking" && (
                <><p>Asks to run <code>{s.ask}</code></p>
                  <div className="session-actions">
                    <button type="button" className="primary" onClick={() => set(i, "working")} aria-label={`Allow ${s.agent} to run ${s.ask}`}>Allow</button>
                    <button type="button" onClick={() => set(i, "stopped")} aria-label={`Deny ${s.agent}`}>Deny</button>
                  </div></>
              )}
              {s.state === "ready" && (
                <><p>{s.diff}</p>
                  <div className="session-actions">
                    <button type="button" className="primary" onClick={() => set(i, "landed")} aria-label={`Land the changes from ${s.agent}`}>Land changes</button>
                  </div></>
              )}
              {s.state === "stopped" && <p>You said no, so nothing ran.</p>}
              {s.state === "landed" && <p>The changes are in your branch.</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- ClipForge Studio: one post, five steps ---------- */

const steps = [
  ["Research", "Find the idea", "Collect sources and trends, then turn a finding into a dated plan with its sources attached."],
  ["Script", "Write the words", "Draft the full script, the scenes and the public description for each platform."],
  ["Media", "Make the video", "Generate scenes with the provider you choose, or import your own footage."],
  ["Review", "Check every detail", "Play it back, fix captions and approve this exact version. Later edits need a fresh approval."],
  ["Schedule", "Pick the moment", "Set a time for each account. It goes out only if you have switched publishing on."],
] as const;

export function ClipForgeDemo() {
  const [step, setStep] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  // On narrow screens the steps scroll sideways, so keep the current one in the middle.
  useEffect(() => {
    const list = tabs.current!;
    const tab = list.children[step] as HTMLElement;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [step]);

  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (step + move + steps.length) % steps.length;
    setStep(next);
    (tabs.current!.children[next] as HTMLElement).focus();
  };
  return (
    <div className="window clip-window">
      <div className="clip-tabs" role="tablist" aria-label="From idea to scheduled post" ref={tabs} onKeyDown={onKey}>
        {steps.map(([name], i) => (
          <button key={name} type="button" role="tab" id={`clip-tab-${i}`} aria-controls="clip-panel" aria-selected={step === i} tabIndex={step === i ? 0 : -1} data-done={i < step} onClick={() => setStep(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className="clip-body" role="tabpanel" id="clip-panel" aria-labelledby={`clip-tab-${step}`}>
        <div className="clip-text" key={step}>
          <h4>{steps[step][1]}</h4>
          <p>{steps[step][2]}</p>
          {step < steps.length - 1
            ? <button type="button" onClick={() => setStep(step + 1)}>Next: {steps[step + 1][0]}</button>
            : <button type="button" onClick={() => setStep(0)}>Back to the start</button>}
        </div>
        <div className="phone" data-step={step} aria-hidden="true">
          <svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMid slice" className="scene">
            <defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15264d" /><stop offset=".62" stopColor="#c9657a" /><stop offset=".72" stopColor="#f7b267" /></linearGradient></defs>
            <rect width="90" height="160" fill="url(#dusk)" />
            <path className="beam" d="M58 62 -30 34v40z" fill="#fff3c4" opacity=".6" />
            <path d="M0 116h90v44H0z" fill="#1b2f55" /><path d="M36 122c8-12 40-14 54-7v45H30z" fill="#0f1a33" />
            <path d="m53 68-4 50h18l-4-50z" fill="#fbf4ea" /><path d="m51.700 84-1 12h14.600l-1-12z" fill="#d9483b" />
            <path d="M53 57h10v11H53z" fill="#ffe9a3" /><path d="m51 57 7-6 7 6zM51 67h14v2.500H51z" fill="#0f1a33" />
          </svg>
          <div className="sheet notes"><b>How lighthouses got their light</b><i /><i /><i /><b>3 sources</b><i /><i /></div>
          <div className="sheet script"><b>Scene 1</b><i /><i /><i /><b>Scene 2</b><i /><i /><b>Scene 3</b><i /><i /></div>
          <p className="caption">Before lamps, keepers burned wood.</p>
          <ul className="slots"><li>YouTube<b>17:00</b></li><li>Instagram<b>18:30</b></li><li>TikTok<b>19:00</b></li></ul>
        </div>
      </div>
    </div>
  );
}
