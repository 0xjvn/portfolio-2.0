import { Link } from "react-router-dom";
import Chrome from "../components/Chrome";
import {
  atAGlance,
  domainPacks,
  earlierWork,
  fdeIntro,
  fdeToolbox,
  protocolDepth,
  supplyIq,
  type Fact,
} from "../data/fde";
import { education, recognition } from "../data/site";

function FactRows({ facts }: { facts: Fact[] }) {
  return (
    <>
      {facts.map((item) => (
        <div key={item.label} style={{ display: "contents" }}>
          <dt>{item.label}</dt>
          <dd>{item.detail}</dd>
        </div>
      ))}
    </>
  );
}

export default function FdePage() {
  return (
    <Chrome track="fde">
      <section className="page-intro">
        <p className="kicker">{fdeIntro.kicker}</p>
        <h1>{fdeIntro.headline}</h1>
        <div className="lede">
          <p>
            {fdeIntro.supplyIqLine.before}
            <a href={supplyIq.url} target="_blank" rel="noreferrer">
              SupplyIQ
            </a>
            {fdeIntro.supplyIqLine.after}
          </p>
          {fdeIntro.lede.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-label">
          <span className="index">01</span> At a glance
        </h2>
        <dl className="fact-grid">
          <FactRows facts={atAGlance} />
        </dl>
      </section>

      <section className="section" id="supplyiq">
        <h2 className="section-label">
          <span className="index">02</span> {supplyIq.label}
        </h2>
        <div className="case-study">
          <h3>
            <a href={supplyIq.url} target="_blank" rel="noreferrer">
              {supplyIq.heading}
            </a>
          </h3>
          <p>{supplyIq.problem}</p>
          <p className="xp-group-heading">What I built</p>
          <div className="xp-entry">
            <ul>
              {supplyIq.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <p className="xp-group-heading case-study-subhead">Decisions that mattered</p>
          <dl className="fact-grid">
            <FactRows facts={supplyIq.decisions} />
          </dl>
        </div>
      </section>

      <section className="section" id="domain-packs">
        <h2 className="section-label">
          <span className="index">03</span> {domainPacks.label}
        </h2>
        <div className="prose-block">
          <h3>{domainPacks.heading}</h3>
          {domainPacks.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="xp-group-heading case-study-subhead">How a new pack gets built</p>
        <div className="parts">
          {domainPacks.steps.map((step, i) => (
            <div className="part" key={step.title}>
              <span className="p-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="earlier">
        <h2 className="section-label">
          <span className="index">04</span> {earlierWork.label}
        </h2>
        <p className="lead-line">{earlierWork.intro}</p>
        <dl className="fact-grid">
          <FactRows facts={earlierWork.items} />
        </dl>
      </section>

      <section className="section">
        <h2 className="section-label">
          <span className="index">05</span> {protocolDepth.heading}
        </h2>
        <div className="callout">
          {protocolDepth.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p style={{ marginTop: "1.25rem", marginBottom: 0 }}>
          <Link className="inline-link" to="/blockchain">
            Protocol and post-quantum work →
          </Link>
        </p>
      </section>

      <section className="section">
        <h2 className="section-label">
          <span className="index">06</span> Toolbox &amp; background
        </h2>
        <dl className="fact-grid">
          <FactRows facts={fdeToolbox} />
          <div style={{ display: "contents" }}>
            <dt>Education</dt>
            <dd>
              <span className="primary">{education.degree}</span>,{" "}
              {education.school}, {education.period}. {education.detail}.
            </dd>
          </div>
          <div style={{ display: "contents" }}>
            <dt>Recognition</dt>
            <dd>
              {recognition.map((r, i) => (
                <span key={r.title}>
                  {i > 0 && <br />}
                  <span className="primary">
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.title}
                      </a>
                    ) : (
                      r.title
                    )}
                  </span>{" "}
                  - {r.detail}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </section>
    </Chrome>
  );
}
