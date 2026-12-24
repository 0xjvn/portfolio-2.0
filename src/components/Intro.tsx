import { identity, pqEth2 } from "../data/site";

export default function Intro() {
  return (
    <section className="intro">
      <p className="kicker">{identity.role}</p>
      <h1>
        I work on <em>Ethereum clients</em> and post-quantum security.
      </h1>
      <p className="lede">
        I'm {identity.name}. I'm in the{" "}
        <strong>top 100 contributors</strong> to go-ethereum, out of roughly
        1,400. Geth is Ethereum's primary execution client, securing over{" "}
        <strong>$300B</strong> in assets. I have merged work on
        the execution and consensus sides, including{" "}
        <strong>Lodestar, lodestar-z, and eth-clients e2store</strong>.
      </p>
      <p className="lede">
        For a client, I built a <strong>post-quantum blockchain</strong> with
        SLH-DSA signatures. It went live on mainnet after 200K+ testnet
        transactions. I also wrote{" "}
        <a href={pqEth2.url}>
          <strong>PQ-Eth2</strong>
        </a>
        , a book-length set of notes on post-quantum migration in consensus
        clients, now kept as a reference.
      </p>
      <div className="meta-row">
        <span className="locale">{identity.location}</span>
        <a href={`mailto:${identity.email}`}>{identity.email}</a>
      </div>
    </section>
  );
}
