import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const links = [
  ["consulting", "Work with us"],
  ["saas", "SaaS"],
  ["open-source", "Open source"],
  ["about", "About"],
  ["faq", "FAQ"],
] as const;

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label="MapexIT, back to top">
      <svg viewBox="310 121 300 456" width="26" height="40" fillRule="evenodd" aria-hidden="true">
        <path d="M316 262A144.3 144.3 0 0 1 604 262L460 404ZM361 248 460 348 559 248A101.3 101.3 0 0 0 361 248ZM449.5 411 460 420 470.5 411V511.5A30.5 30.5 0 1 1 449.5 511.5ZM460 528A12 12 0 1 0 460 552A12 12 0 1 0 460 528Z" />
        <path className="brand-teal" d="M460 207A42 42 0 1 0 460 291A42 42 0 1 0 460 207ZM316 276 396 354V434C350 396 317 335 316 276ZM406 379 427 399V452L405 478A30.5 30.5 0 1 1 387.5 467.2L406 445ZM381 485.5A12 12 0 1 0 381 509.5A12 12 0 1 0 381 485.5ZM604 276 524 354V434C570 396 603 335 604 276ZM514 379 493 399V452L515 478A30.5 30.5 0 1 0 532.5 467.2L514 445ZM539 485.5A12 12 0 1 0 539 509.5A12 12 0 1 0 539 485.5Z" />
      </svg>
      <span>Mapex<span className="brand-teal">IT</span></span>
    </a>
  );
}

function ThemeButton() {
  const [dark, setDark] = useState(() => {
    const chosen = document.documentElement.dataset.theme;
    return chosen ? chosen === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const toggle = () => {
    const apply = () => {
      flushSync(() => setDark(!dark));
      const theme = dark ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem("theme", theme); } catch { /* storage can be blocked; the choice then lasts for this visit */ }
      window.dispatchEvent(new Event("themechange"));
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  };
  return (
    <button type="button" className="theme" onClick={toggle} aria-label={dark ? "Use light theme" : "Use dark theme"}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" data-dark={dark}>
        <mask id="moon"><rect width="24" height="24" fill="#fff" /><circle className="bite" cx="17" cy="8" r="6.5" fill="#000" /></mask>
        <circle className="disc" cx="12" cy="12" r="8" fill="currentColor" mask="url(#moon)" />
        <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M19.4 4.6 18 6M6 18l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [mark, setMark] = useState({ left: 0, width: 0 });
  const header = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // Highlight the section that crosses the upper third of the screen.
  useEffect(() => {
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) inView[e.isIntersecting ? "add" : "delete"](e.target.id);
        setCurrent(links.find(([id]) => inView.has(id))?.[0] ?? null);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    links.forEach(([id]) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>("[aria-current]");
      if (link) setMark({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list.current!);
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      header.current?.querySelector<HTMLElement>(".menu-button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className="header" data-open={open} ref={header}>
      <div className="wrap header-row">
        <Brand />
        <nav id="main-nav" aria-label="Main" onClick={() => setOpen(false)}>
          <div className="nav-links" ref={list}>
            <i className="nav-mark" data-on={current !== null} style={{ width: mark.width, transform: `translateX(${mark.left}px)` }} />
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>{label}</a>
            ))}
          </div>
          <a className="button small" href="#contact">Contact</a>
        </nav>
        <ThemeButton />
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
