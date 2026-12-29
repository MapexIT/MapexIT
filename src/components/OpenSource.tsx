import { useState } from "react";
import { openSource, products } from "../content";
import { AdeDemo, ClipForgeDemo } from "./Demos";

function Commands({ title, lines }: { title: string; lines: string[] }) {
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setLabel("Copied");
    } catch {
      setLabel("Select the text to copy");
    }
    window.setTimeout(() => setLabel("Copy"), 2000);
  };
  return (
    <div className="commands">
      <div className="commands-bar">
        <span>{title}</span>
        <button type="button" onClick={copy} aria-live="polite">{label}</button>
      </div>
      <pre tabIndex={0} aria-label={title}><code>{lines.join("\n")}</code></pre>
    </div>
  );
}

const demos = { ade: AdeDemo, clipforge: ClipForgeDemo };

export function OpenSource() {
  return openSource.map((p) => {
    const Demo = demos[p.id];
    return (
      <article className="open-card" id={p.id} key={p.id}>
        <div className="open-intro">
          <div>
            <header className="product-name">
              <img src={products[p.id].logo} alt="" width="48" height="48" />
              <h3>{products[p.id].name}</h3>
            </header>
            <p className="tagline">{p.tagline}</p>
          </div>
          <div>
            <p>{p.body}</p>
            <a className="button" href={p.repo} target="_blank" rel="noreferrer">View {products[p.id].name} on GitHub</a>
            {p.repoPrivate && <p className="repo-note">This repository is private for now, so GitHub shows it only to people with access.</p>}
          </div>
        </div>
        <Demo />
        <ul className="features">
          {p.features.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}
        </ul>
        <div className="open-tech">
          <dl className="facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <Commands title={p.commandsTitle} lines={p.commands} />
        </div>
      </article>
    );
  });
}
