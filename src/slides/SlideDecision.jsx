export default function SlideDecision() {
  return (
    <>
<div className="kicker"><i></i>02 · the decision</div>
  <h1>Cloud instead of a physical server core</h1>
  <div className="fit">
    <div className="choice-row">
      <article className="choice reject">
        <div className="badge">✕</div>
        <div className="art">
          <svg viewBox="0 0 220 200" >
            <rect x="58" y="24" width="104" height="140" rx="10" fill="#132033" stroke="#ff6b7a" strokeWidth="3"/>
            <rect x="70" y="40" width="80" height="16" rx="3" fill="#1a2d42"/>
            <rect x="70" y="66" width="80" height="16" rx="3" fill="#1a2d42"/>
            <rect x="70" y="92" width="80" height="16" rx="3" fill="#1a2d42"/>
            <rect x="70" y="118" width="80" height="16" rx="3" fill="#1a2d42"/>
            <circle cx="80" cy="48" r="3.5" fill="#ff6b7a"/>
            <circle cx="80" cy="74" r="3.5" fill="#ff6b7a"/>
            <circle cx="80" cy="100" r="3.5" fill="#5a7088"/>
            <circle cx="80" cy="126" r="3.5" fill="#5a7088"/>
            <rect x="50" y="168" width="120" height="12" rx="3" fill="#2f4a66"/>
            <line x1="42" y1="30" x2="178" y2="166" stroke="#ff6b7a" strokeWidth="12" strokeLinecap="round"/>
            <line x1="178" y1="30" x2="42" y2="166" stroke="#ff6b7a" strokeWidth="12" strokeLinecap="round"/>
          </svg>
        </div>
        <h2>Physical server</h2>
        <p>Self-hosted core · high CapEx · hard 5× burst · manual ops</p>
      </article>
      <div className="vs-pill">VS</div>
      <article className="choice accept">
        <div className="badge">✓</div>
        <div className="art">
          {/* classic cloud icon */}
          <svg viewBox="0 0 240 200"  aria-label="Cloud">
            <path d="M68 128c-22 0-40-16-40-36 0-18 13-33 30-36 4-24 24-42 49-42 22 0 41 13 48 33 4-2 8-3 13-3 18 0 32 14 32 32 0 2 0 4-1 6 16 4 28 18 28 35 0 20-16 36-36 36H68z"
              fill="#1a2d42" stroke="#3de0c5" strokeWidth="5" strokeLinejoin="round"/>
            <circle cx="150" cy="108" r="36" fill="#3de0c5"/>
            <path d="M132 108 l12 12 24-28" fill="none" stroke="#061018" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2>Cloud (DigitalOcean)</h2>
        <p>Singapore · autoscale · Docker / Kubernetes · automate deploy</p>
      </article>
    </div>
  </div>
  <div className="point">Verdict: <span className="gold">cloud for the always-on API and ledger</span>. Windows tellers stay on physical PCs at the branch.</div>
  <footer><span>physical ✕ · cloud ✓</span><span>03 / 18</span></footer>
    </>
  );
}
