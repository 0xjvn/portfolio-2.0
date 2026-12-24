import { Link } from "react-router-dom";
import { identity, resumes, tracks } from "../data/site";

export default function LandingPage() {
  const year = new Date().getFullYear();
  return (
    <div className="page">
      <div className="landing-masthead">
        <span className="name">{identity.name}</span>
        <span className="contact-links" style={{ margin: 0 }}>
          <span>{identity.location}</span>
          <a href={`mailto:${identity.email}`}>email</a>
          {resumes.map((r) => (
            <a key={r.file} href={r.file} target="_blank" rel="noreferrer">
              {r.label.toLowerCase()}
            </a>
          ))}
        </span>
      </div>

      <section className="landing-hero">
        <p className="kicker">Software engineer · AI products · Ethereum</p>
        <h1>
          I take AI products from proof of concept to production,{" "}
          <em>inside the customer's workflow.</em>
        </h1>
        <p className="lede">
          I'm {identity.name}. I'm the sole engineer on{" "}
          <a href="https://supplyiq.vlinder.io/" target="_blank" rel="noreferrer">
            SupplyIQ
          </a>{" "}
          at Vlinder, which turns messy supply-chain documents, from handwritten notebooks to
          scanned invoices, into checked, structured data. I built it end to end, and I adapt it for
          each customer through domain packs that teach a shared engine how that customer's business
          works.
        </p>
        <p className="lede">
          Alongside that, I work on Ethereum's core clients, where I'm in the top 100 go-ethereum
          contributors, and on post-quantum security. For a client, I built a post-quantum
          blockchain that is now on mainnet.
        </p>
      </section>

      <nav className="tracks" aria-label="Choose a track">
        {tracks
          .filter((t) => !t.hidden)
          .map((t) => (
            <Link key={t.id} to={t.path} className="track-row" data-track={t.id}>
              <span className="t-index">{t.index}</span>
              <span className="t-body">
                <span className="t-discipline">
                  {t.discipline}
                  {t.status && <span className="t-status">{t.status}</span>}
                </span>
                <h2>{t.name}</h2>
                <p className="t-blurb">{t.blurb}</p>
              </span>
              <span className="t-enter">read →</span>
            </Link>
          ))}
      </nav>

      <footer className="site-footer">
        <span>
          © {year} {identity.name}
        </span>
        <span className="contact-links" style={{ margin: 0 }}>
          <a href={`mailto:${identity.email}`}>email</a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>
          {resumes.map((r) => (
            <a key={r.file} href={r.file} target="_blank" rel="noreferrer">
              {r.label.toLowerCase()}
            </a>
          ))}
        </span>
      </footer>
    </div>
  );
}
