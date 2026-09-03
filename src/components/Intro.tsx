import { identity, pqEth2 } from "../data/site";

export default function Intro() {
  return (
    <section className="intro">
      <p className="kicker">{identity.role}</p>
      <h1>
        I work on <em>Ethereum clients</em> and the backend systems around
        them.
      </h1>
      <p className="lede">
        I'm {identity.name}. I'm in the{" "}
        <strong>top 100 contributors</strong> to go-ethereum, the primary
        implementation of a globally distributed, fault-tolerant network
        securing over <strong>$300B</strong> in assets. I have merged work on
        the execution and consensus sides, including <strong>Lodestar, lodestar-z, and eth-clients e2store</strong>. I also write{" "}
        <a href={pqEth2.url}>
          <strong>PQ-Eth2</strong>
        </a>
        , a book-length set of notes on post-quantum migration in consensus
        clients. At Vlinder I build backend systems and work on a post-quantum Geth fork using NIST-approved signatures.
      </p>
      <div className="meta-row">
        <span className="locale">{identity.location}</span>
        <a href={`mailto:${identity.email}`}>{identity.email}</a>
      </div>
    </section>
  );
}
