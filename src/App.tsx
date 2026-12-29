import { Brand, Header } from "./components/Header";
import { OpenSource } from "./components/OpenSource";
import { Kernova, PageHarbor } from "./components/Saas";
import { Terrain, type Peak } from "./components/Terrain";
import { TopoMap } from "./components/TopoMap";
import { faqs, products, site } from "./content";

const comparison = [
  ["Products", "PageHarbor, with Kernova to follow", "ADE and ClipForge Studio"],
  ["Cost", "Paid", "Free under the MIT licence"],
  ["Where it runs", "Online, operated by MapexIT", "On your own computer"],
  ["Setup", "Create an account in the browser", "Build and run it from source"],
  ["Source code", "Closed service", "Open to read, change and share"],
] as const;

const principles = [
  ["You have the final say", "PageHarbor shows you a private preview, ADE asks before an agent acts, and ClipForge Studio waits for your review. Publishing is your decision."],
  ["Your work stays yours", "Export your PageHarbor site. Keep ADE and ClipForge Studio history on your own machine. Share a Kernova certificate with anyone."],
  ["We say what is ready", "If something is not published yet or has not been proven in live use, we tell you on this page."],
] as const;

const closingPeaks: Peak[] = [
  { id: "a", x: 0.78, y: 0.55, h: 1, s: 0.2 },
  { id: "b", x: 0.3, y: 0.2, h: 0.5, s: 0.16 },
];

export function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <h1>
                {["Software", "for building,", "publishing", "and learning"].map((line, i) => (
                  <span className="line" key={line}><span style={{ animationDelay: `${i * 90}ms` }}>{line} </span></span>
                ))}
              </h1>
              <p>
                Take an IT course, get a website, direct your coding agents or run a content studio. MapexIT makes a product
                for each.
              </p>
              <div className="actions">
                <a className="button" href="#services">See our services</a>
                <a className="button quiet" href={site.github} target="_blank" rel="noreferrer">MapexIT on GitHub</a>
              </div>
            </div>
            <TopoMap />
          </div>
        </section>

        <div id="services">
          <section className="section wrap" id="saas">
            <div className="section-head">
              <h2>SaaS, run by us</h2>
              <p>Paid services that work in your browser, with nothing to install or maintain. Try a piece of each one below.</p>
            </div>
            <Kernova />
            <PageHarbor />
          </section>

          <section className="section band" id="open-source">
            <div className="wrap">
              <div className="section-head">
                <h2>Open source, run by you</h2>
                <p>Free desktop apps under the MIT licence. Try the examples, then see what they are built with and how to start.</p>
              </div>
              <OpenSource />
            </div>
          </section>
        </div>

        <section className="section wrap" id="compare">
          <div className="section-head">
            <h2>Which one suits you?</h2>
          </div>
          <table className="compare">
            <thead>
              <tr><td /><th scope="col">SaaS</th><th scope="col">Open source</th></tr>
            </thead>
            <tbody>
              {comparison.map(([label, saas, open]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td data-label="SaaS">{saas}</td>
                  <td data-label="Open source">{open}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="section wrap about" id="about">
          <div className="section-head">
            <h2>About MapexIT</h2>
            <p>
              We are a software company that builds its own products. They serve different people, and the same three rules
              apply to all of them.
            </p>
          </div>
          <ul className="principles">
            {principles.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </section>

        <section className="section wrap about" id="faq">
          <div className="section-head"><h2>Common questions</h2></div>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section className="section wrap" id="contact">
          <div className="contact">
            <Terrain peaks={closingPeaks} />
            <h2>Talk to MapexIT</h2>
            <p>Ask about Kernova or PageHarbor, report a problem or offer a contribution.</p>
            <div className="actions">
              {site.email && <a className="button" href={`mailto:${site.email}`}>Email {site.email}</a>}
              <a className={site.email ? "button quiet" : "button"} href={site.github} target="_blank" rel="noreferrer">
                Find us on GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <div><Brand /><p>Software for building, publishing and learning.</p></div>
          {(["saas", "open"] as const).map((kind) => (
            <nav key={kind} aria-label={kind === "saas" ? "SaaS products" : "Open source products"}>
              <h2>{kind === "saas" ? "SaaS" : "Open source"}</h2>
              {Object.entries(products).filter(([, p]) => p.kind === kind).map(([id, p]) => (
                <a key={id} href={`#${id}`}>{p.name}</a>
              ))}
            </nav>
          ))}
          <nav aria-label="Company">
            <h2>Company</h2>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <p className="wrap legal">© {new Date().getFullYear()} MapexIT</p>
      </footer>
    </>
  );
}
