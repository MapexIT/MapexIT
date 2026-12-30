import { useState } from "react";
import { offers, startingPoints } from "../content";

export function Consulting() {
  const [picked, setPicked] = useState(0);
  const point = startingPoints[picked];
  return (
    <>
      <div className="offers">
        {offers.map((offer) => (
          <article key={offer.id} id={offer.id}>
            <h3>{offer.name}</h3>
            <p className="tagline">{offer.tagline}</p>
            <p>{offer.body}</p>
            <ul className="ticks">{offer.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>

      <div className="start">
        <fieldset>
          <legend>Where are you starting from?</legend>
          {startingPoints.map((p, i) => (
            <button key={p.label} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{p.label}</button>
          ))}
        </fieldset>
        <div className="start-answer" aria-live="polite">
          <div key={picked}>
            <h3>{point.title}</h3>
            <dl>
              <div><dt>We begin by</dt><dd>{point.first}</dd></div>
              <div><dt>You come away with</dt><dd>{point.result}</dd></div>
            </dl>
            <a className="button" href="#contact">Tell us about it</a>
          </div>
        </div>
      </div>
    </>
  );
}
