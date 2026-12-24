import { contributions, draftWork, identity } from "../data/site";

export default function Contributions() {
  return (
    <section id="contributions" className="section">
      <h2 className="section-label">
        <span className="index">01</span> Client contributions
      </h2>
      <p className="contrib-preamble">
        Selected merged PRs, strongest first, from 10+ merged in go-ethereum. Recent work covers era
        files and history expiry across Geth, both Lodestar clients, and the e2store spec. See{" "}
        <a href={identity.gethContributions} target="_blank" rel="noreferrer">
          all my go-ethereum commits
        </a>
        .
      </p>

      {contributions.slice(0, 1).map((repo) => (
        <div className="repo-block" key={repo.repo}>
          <div className="repo-head">
            <h3>
              <a href={repo.url} target="_blank" rel="noreferrer">
                <span className="org">{repo.org}/</span>
                {repo.repo}
              </a>
            </h3>
            <span className="repo-meta">
              {repo.layer} · {repo.language}
            </span>
          </div>
          <ul className="pr-list">
            {repo.prs.map((pr) => (
              <li key={pr.number}>
                <span className="pr-num">
                  <a href={pr.url} target="_blank" rel="noreferrer">
                    #{pr.number}
                  </a>
                </span>
                <span className="pr-title">{pr.title}</span>
                <span className="pr-date">{pr.merged}</span>
                {pr.note && <span className="pr-note">{pr.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="repo-block">
        <div className="repo-head">
          <h3>Consensus clients &amp; specs</h3>
          <span className="repo-meta">Consensus layer · TypeScript, Zig, Spec</span>
        </div>
        <p className="contrib-preamble" style={{ marginBottom: 0 }}>
          Matching era-file fixes in{" "}
          {contributions.slice(1).map((repo, i, rest) => (
            <span key={repo.repo}>
              {i > 0 && (i === rest.length - 1 ? " and " : ", ")}
              {repo.repo === "e2store-format-specs"
                ? "the e2store format spec"
                : repo.repo === "lodestar"
                  ? "Lodestar"
                  : repo.repo}{" "}
              <a href={repo.prs[0].url} target="_blank" rel="noreferrer">
                #{repo.prs[0].number}
              </a>
            </span>
          ))}
          .
        </p>
      </div>

      <div className="contrib-footnote">
        <p>
          {draftWork.text}{" "}
          <a href={draftWork.prUrl} target="_blank" rel="noreferrer">
            {draftWork.prLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
