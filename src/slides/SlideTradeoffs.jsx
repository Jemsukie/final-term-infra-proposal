export default function SlideTradeoffs() {
  return (
    <>
<div className="kicker"><i></i>12 · trade-offs</div>
  <h1>Honest priorities for a small team</h1>
  <div className="fit">
    <div className="rows">
      <div className="row"><h2>Buy first</h2><p>DOKS + LB + HA DB + VPN/VPC + GitHub/Docker Hub pipeline + tested restores.</p></div>
      <div className="row"><h2>Defer</h2><p>Multi-country active-active, heavy Amazon Web Services specialty services, on-prem secondary DC.</p></div>
      <div className="row"><h2>Skills</h2><p>Linux, Docker, basic Kubernetes, Go deploy pipeline, WireGuard/VPN, monitoring.</p></div>
      <div className="row"><h2>Risk left</h2><p>Singapore-region outage. Mitigate later with a warm standby when budget grows.</p></div>
    </div>
  </div>
  <div className="point">v1: automate HA inside <span className="gold">Singapore</span>. Multi-region waits.</div>
  <footer><span>trade-offs</span><span>16 / 18</span></footer>
    </>
  );
}
