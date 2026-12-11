import { assetUrl } from '../assetUrl.js';

export default function SlideDevOps() {
  return (
    <>
<div className="kicker"><i></i>Figure 3 · DevOps pipeline</div>
  <h1>GitHub → Docker Hub → DOKS</h1>
  <div className="fit">
    <div className="stage">
      <svg viewBox="0 0 1180 500" >
        {/* github */}
        <rect x="40" y="160" width="180" height="120" rx="16" fill="#132033" stroke="#3de0c5" strokeWidth="2"/>
        <image href={assetUrl("logos/github.svg")} x="58" y="182" width="36" height="36"/>
        <text x="150" y="198" fill="#f5f8fc" fontSize="16" fontWeight="800">GitHub</text>
        <text x="150" y="220" fill="#9db0c6" fontSize="12">push / PR</text>
        <text x="130" y="248" textAnchor="middle" fill="#ffc857" fontSize="11" fontFamily="JetBrains Mono,monospace">main + PRs</text>

        <path className="dash teal" d="M230 220 H300" strokeWidth="3"/>

        {/* ci */}
        <rect x="300" y="160" width="160" height="120" rx="16" fill="#132033" stroke="#ffc857" strokeWidth="2"/>
        <text x="380" y="210" textAnchor="middle" fill="#f5f8fc" fontSize="16" fontWeight="800">CI Actions</text>
        <text x="380" y="234" textAnchor="middle" fill="#9db0c6" fontSize="12">test · build image</text>

        <path className="dash gold" d="M470 220 H540" strokeWidth="3"/>

        {/* docker hub */}
        <rect x="540" y="120" width="240" height="200" rx="16" fill="#132033" stroke="#2496ED" strokeWidth="2"/>
        <image href={assetUrl("logos/docker.svg")} x="560" y="136" width="28" height="28"/>
        <text x="680" y="156" fill="#2496ED" fontSize="16" fontWeight="800">Docker Hub</text>
        <text x="660" y="182" textAnchor="middle" fill="#9db0c6" fontSize="11">registry · branch tags</text>
        <rect x="565" y="198" width="190" height="28" rx="8" fill="#0e1a2b" stroke="#3de0c5"/>
        <text x="660" y="217" textAnchor="middle" fill="#3de0c5" fontSize="13" fontWeight="700">test</text>
        <rect x="565" y="236" width="190" height="28" rx="8" fill="#0e1a2b" stroke="#ffc857"/>
        <text x="660" y="255" textAnchor="middle" fill="#ffc857" fontSize="13" fontWeight="700">staging</text>
        <rect x="565" y="274" width="190" height="28" rx="8" fill="#0e1a2b" stroke="#ff6b7a"/>
        <text x="660" y="293" textAnchor="middle" fill="#ff6b7a" fontSize="13" fontWeight="700">prod</text>

        <path className="dash teal slow" d="M790 220 H860" strokeWidth="3"/>

        {/* doks */}
        <rect x="860" y="140" width="280" height="160" rx="16" fill="#132033" stroke="#326CE5" strokeWidth="2"/>
        <image href={assetUrl("logos/kubernetes.svg")} x="986" y="152" width="28" height="28"/>
        <text x="1000" y="200" textAnchor="middle" fill="#f5f8fc" fontSize="15" fontWeight="800">DOKS · Singapore</text>
        <text x="1000" y="226" textAnchor="middle" fill="#9db0c6" fontSize="13">pull tagged image</text>
        <text x="1000" y="250" textAnchor="middle" fill="#9db0c6" fontSize="13">rolling update · HPA</text>
        <text x="1000" y="276" textAnchor="middle" fill="#3de0c5" fontSize="11" fontWeight="700">prod tag → prod only</text>

        {/* bottom callouts */}
        <rect x="40" y="360" width="350" height="90" rx="14" fill="#1a2d42"/>
        <text x="215" y="400" textAnchor="middle" fill="#ffc857" fontSize="15" fontWeight="800">Observe</text>
        <text x="215" y="424" textAnchor="middle" fill="#d7e3f0" fontSize="13">metrics · logs · alerts</text>
        <rect x="415" y="360" width="350" height="90" rx="14" fill="#1a2d42"/>
        <text x="590" y="400" textAnchor="middle" fill="#3de0c5" fontSize="15" fontWeight="800">Promote tags</text>
        <text x="590" y="424" textAnchor="middle" fill="#d7e3f0" fontSize="13">test → staging → prod</text>
        <rect x="790" y="360" width="350" height="90" rx="14" fill="#1a2d42"/>
        <text x="965" y="400" textAnchor="middle" fill="#ff6b7a" fontSize="15" fontWeight="800">vs physical</text>
        <text x="965" y="424" textAnchor="middle" fill="#d7e3f0" fontSize="13">no SSH snowflake servers</text>
      </svg>
    </div>
  </div>
  <div className="point">Branches map to environments: <span className="gold">test</span>, <span className="gold">staging</span>, <span className="gold">prod</span> images on Docker Hub. Prod deploy is a tag pull, not a hand-built box.</div>
  <footer><span>figure 3 · devops</span><span>10 / 18</span></footer>
    </>
  );
}
