import { Consulting } from "./components/Consulting";
import { Brand, Header } from "./components/Header";
import { OpenSource } from "./components/OpenSource";
import { Kernova, PageHarbor } from "./components/Saas";
import { Terrain, type Peak } from "./components/Terrain";
import { TopoMap } from "./components/TopoMap";
import { faqs, offers, products, site } from "./content";

const comparison = [
  ["Products", "PageHarbor, with Kernova to follow", "ADE and ClipForge Studio"],
  ["Cost", "Paid", "Free under the MIT licence"],
  ["Where it runs", "Online, operated by MapexIT", "On your own computer"],
  ["Setup", "Create an account in the browser", "Build and run it from source"],
  ["Source code", "Closed service", "Open to read, change and share"],
] as const;

const principles = [
  ["We know what it is like to own the result", "We design, build and run products of our own. So we think about the day after launch too: who will maintain it, what it will cost to run and what happens when something breaks."],
  ["You talk to the people doing the work", "Your questions go to the people who write the code. Nothing gets lost on the way, and you get answers in plain language."],
  ["You are never left guessing", "You see progress in working software. If something is late, harder than expected or not worth building, you hear it from us early, while you can still choose."],
  ["You stay in charge", "Our products ask before they act, and so do we. The decisions are yours, and we leave you with code and documentation you can carry on with, with us or without us."],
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
                {["Let’s build", "software that", "people enjoy", "using"].map((line, i) => (
                  <span className="line" key={line}><span style={{ animationDelay: `${i * 90}ms` }}>{line} </span></span>
                ))}
              </h1>
              <p>
                Bring us a problem, a plan or half an idea. We will help you work out what to build, then build it with you.
                We make products of our own too, so we know what it takes.
              </p>
              <div className="actions">
                <a className="button" href="#contact">Start a project</a>
                <a className="button quiet" href="#services">See what we do</a>
              </div>
            </div>
            <TopoMap />
          </div>
        </section>

        <div id="services">
          <section className="section wrap" id="consulting">
            <div className="section-head">
              <h2>Your project, built with you</h2>
              <p>Hire us to think it through, to build it, or both. You don’t need a specification to get in touch, only something you would like to be better.</p>
            </div>
            <Consulting />
          </section>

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
            <h2>Which product suits you?</h2>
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
            <h2>Why you’ll like working with us</h2>
            <p>
              MapexIT is a software company with a simple belief: good software should leave you feeling capable. It takes on
              the tedious part, and you keep the decisions.
            </p>
            <p>
              We work the same way with people. We ask a lot of questions, say what we think and care about the small details
              your users will notice. Your project gets the same care as the products that carry our own name.
            </p>
            <a className="button" href="#contact">Work with us</a>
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
            <h2>What would you like to make better?</h2>
            <p>
              Tell us in a few sentences. It doesn’t have to be polished, and you don’t need to know the technical words. You
              can also ask us about any of our products.
            </p>
            <div className="actions">
              {site.email && <a className="button" href={`mailto:${site.email}`}>Email {site.email}</a>}
              {!site.email && <a className="button" href={site.enquiry} target="_blank" rel="noreferrer">Write to us on GitHub</a>}
              <a className="button quiet" href={site.github} target="_blank" rel="noreferrer">See our GitHub</a>
            </div>
            {!site.email && <p className="contact-note">You need a GitHub account, and anyone can read what you post there, so please leave out confidential details.</p>}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <div><Brand /><p>Consulting, software development and products of our own.</p></div>
          <nav aria-label="Work with us">
            <h2>Work with us</h2>
            {offers.map((o) => <a key={o.id} href={`#${o.id}`}>{o.name}</a>)}
          </nav>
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
