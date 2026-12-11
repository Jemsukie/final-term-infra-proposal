export default function SlideSequence() {
  return (
    <>
<div className="kicker"><i></i>Figure 2 · sequence diagram</div>
  <h1>How a cash transfer moves</h1>
  <div className="fit">
    <div className="stage">
      <svg viewBox="0 0 1180 500" >
        <defs>
          <marker id="arrow-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#3de0c5"/>
          </marker>
          <marker id="arrow-gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#ffc857"/>
          </marker>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#9db0c6"/>
          </marker>
        </defs>
        <g fontSize="12" fontWeight="800" fill="#f5f8fc" textAnchor="middle">
          <rect x="40" y="16" width="110" height="40" rx="10" fill="#132033" stroke="#3de0c5"/>
          <text x="95" y="41">Customer</text>
          <rect x="210" y="16" width="110" height="40" rx="10" fill="#132033" stroke="#3de0c5"/>
          <text x="265" y="41">LB SGP</text>
          <rect x="380" y="16" width="110" height="40" rx="10" fill="#132033" stroke="#ffc857"/>
          <text x="435" y="41">Go API</text>
          <rect x="550" y="16" width="110" height="40" rx="10" fill="#132033" stroke="#3de0c5"/>
          <text x="605" y="41">Postgres</text>
          <rect x="760" y="16" width="110" height="40" rx="10" fill="#132033" stroke="#ffc857"/>
          <text x="815" y="41">Teller</text>
          <rect x="950" y="16" width="130" height="40" rx="10" fill="#132033" stroke="#ffc857"/>
          <text x="1015" y="41">VPN / Queue</text>
        </g>
        <g stroke="#2f4a66" strokeWidth="2" strokeDasharray="4 8">
          <line x1="95" y1="62" x2="95" y2="410"/>
          <line x1="265" y1="62" x2="265" y2="410"/>
          <line x1="435" y1="62" x2="435" y2="410"/>
          <line x1="605" y1="62" x2="605" y2="410"/>
          <line x1="815" y1="62" x2="815" y2="410"/>
          <line x1="1015" y1="62" x2="1015" y2="410"/>
        </g>
        <path className="dash teal" d="M95 95 H265" strokeWidth="2.5" markerEnd="url(#arrow-teal)"/>
        <text x="180" y="86" fill="#3de0c5" fontSize="11" fontWeight="700" textAnchor="middle">1 HTTPS request</text>
        <path className="dash teal slow" d="M265 125 H435" strokeWidth="2.5" markerEnd="url(#arrow-teal)"/>
        <text x="350" y="116" fill="#3de0c5" fontSize="11" fontWeight="700" textAnchor="middle">2 to healthy pod</text>
        <path className="dash teal" d="M435 155 H605" strokeWidth="2.5" markerEnd="url(#arrow-teal)"/>
        <text x="520" y="146" fill="#3de0c5" fontSize="11" fontWeight="700" textAnchor="middle">3 ledger write</text>
        <path className="dash teal slow" d="M605 185 H435" strokeWidth="2.5" markerEnd="url(#arrow-muted)"/>
        <text x="520" y="176" fill="#9db0c6" fontSize="11" textAnchor="middle">4 commit ok</text>
        <path className="dash teal" d="M435 215 H95" strokeWidth="2.5" markerEnd="url(#arrow-teal)"/>
        <text x="265" y="206" fill="#3de0c5" fontSize="11" fontWeight="700" textAnchor="middle">5 receipt to app</text>

        <path className="dash gold" d="M815 270 H1015" strokeWidth="2.5" markerEnd="url(#arrow-gold)"/>
        <text x="915" y="261" fill="#ffc857" fontSize="11" fontWeight="700" textAnchor="middle">A queue if WAN down</text>
        <path className="dash gold slow" d="M1015 310 H435" strokeWidth="2.5" markerEnd="url(#arrow-gold)"/>
        <text x="725" y="301" fill="#ffc857" fontSize="11" fontWeight="700" textAnchor="middle">B VPN → same Go API</text>
        <path className="dash gold" d="M435 350 H605" strokeWidth="2.5" markerEnd="url(#arrow-gold)"/>
        <text x="520" y="341" fill="#ffc857" fontSize="11" fontWeight="700" textAnchor="middle">C ledger write</text>
        <path className="dash gold slow" d="M605 385 H815" strokeWidth="2.5" markerEnd="url(#arrow-muted)"/>
        <text x="710" y="376" fill="#9db0c6" fontSize="11" textAnchor="middle">D confirm on Windows</text>

        <rect x="40" y="430" width="1100" height="44" rx="10" fill="#1a2d42"/>
        <text x="590" y="458" textAnchor="middle" fill="#ffc857" fontSize="13" fontWeight="800">Public HTTPS for customers · private VPN for tellers · one API · one ledger</text>
      </svg>
    </div>
  </div>
  <footer><span>figure 2 · sequence</span><span>08 / 18</span></footer>
    </>
  );
}
