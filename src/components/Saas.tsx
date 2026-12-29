import { products } from "../content";
import { KernovaDemo, PageHarborDemo } from "./Demos";

const paths = ["Fundamentals", "System Design", "Cybersecurity", "Software Design", "Data Science", "AI-Powered Development"];
const numbers = [["60", "courses"], ["6", "learning paths"], ["200", "hands-on labs"]] as const;

export function Kernova() {
  return (
    <article className="product" id="kernova">
      <div className="product-copy">
        <header className="product-name">
          <img src={products.kernova.logo} alt="" width="48" height="48" />
          <h3>Kernova</h3>
          <span className="status">Not published yet</span>
        </header>
        <p className="tagline">IT courses for people who want to know why it works.</p>
        <p>
          Kernova teaches how modern software behaves, where it breaks and what each choice costs. Read a lesson, try it in a
          lab on your own laptop, then work through a situation engineers meet on the job.
        </p>
        <dl className="numbers">
          {numbers.map(([n, label]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
        </dl>
        <ul className="ticks">
          <li>Set a weekly goal and pick up where you left off</li>
          <li>Keep private notes beside every lesson</li>
          <li>Earn a signed certificate that employers can check online</li>
        </ul>
        <ul className="tags" aria-label="Learning paths">{paths.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="price"><strong>Pay per course once it opens.</strong> Every course you buy will be yours for life.</p>
        <a className="button" href="#contact">Ask about Kernova</a>
      </div>
      <KernovaDemo />
    </article>
  );
}

export function PageHarbor() {
  return (
    <article className="product flip" id="pageharbor">
      <div className="product-copy">
        <header className="product-name">
          <img src={products.pageharbor.logo} alt="" width="48" height="48" />
          <h3>PageHarbor</h3>
          <span className="status live">Published</span>
        </header>
        <p className="tagline">A business website you change by asking.</p>
        <p>
          PageHarbor is for shops, cafés and independent professionals who need a good website and have no time to build one.
          Describe your business to get started. After that, a sentence is enough to change a page.
        </p>
        <ul className="ticks">
          <li>See every change in a private preview first</li>
          <li>Go back to an earlier version if you change your mind</li>
          <li>Export the source and host it wherever you like</li>
        </ul>
        <dl className="plans">
          <div><dt>Builder</dt><dd>Create your site, edit it by asking and export it.</dd></div>
          <div><dt>Managed hosting</dt><dd>An optional extra. We keep the site online, on your own domain.</dd></div>
        </dl>
        <p className="price"><strong>Paid plans.</strong> Get in touch for current prices.</p>
        <a className="button" href="#contact">Ask about PageHarbor</a>
      </div>
      <PageHarborDemo />
    </article>
  );
}
