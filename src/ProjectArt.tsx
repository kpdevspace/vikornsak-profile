export function ProjectArt({ kind }: { kind: string }) {
  return (
    <div className={`project-art ${kind}`} aria-hidden="true">
      {kind === "hearing" ? (
        <div className="wave">
          {Array.from({ length: 29 }, (_, i) => (
            <i
              key={i}
              style={{
                height: `${12 + Math.abs(Math.sin(i * 0.73)) * 60 + Math.sin(i * 0.2) * 20}%`,
              }}
            />
          ))}
        </div>
      ) : kind === "membership" ? (
        <div className="member-card">
          <span>MEMBERSHIP</span>
          <div>
            M<span className="card-mark">✳</span>
          </div>
          <small>MEMBER CARD</small>
        </div>
      ) : kind === "logistics" ? (
        <div className="process-flow">
          <span>
            01
            <br />
            <b>Plan</b>
          </span>
          <i />
          <span>
            02
            <br />
            <b>Produce</b>
          </span>
          <i />
          <span>
            03
            <br />
            <b>Deliver</b>
          </span>
        </div>
      ) : kind === "screening" ? (
        <div className="health-art">
          <span>+</span>
          <div />
          <div />
          <div />
        </div>
      ) : (
        <div className="window-art">
          <div className="window-bar">
            <i />
            <i />
            <i />
            <span>
              {kind === "enterprise"
                ? "OPERATIONS"
                : kind === "funding"
                  ? "RESEARCH FUNDING"
                  : "RESEARCH WORKSPACE"}
            </span>
          </div>
          <div className="window-body">
            <aside>
              <i />
              <i />
              <i />
              <i />
            </aside>
            <div>
              <div className="mini-cards">
                <i />
                <i />
                <i />
              </div>
              <div className="mini-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
