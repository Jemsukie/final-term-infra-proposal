export default function SlideDefense() {
  return (
    <>
<div className="kicker"><i></i>05 · defense</div>
  <h1>Own tellers. Automate the always-on core.</h1>
  <div className="fit">
    <div className="grid4">
      <article className="quad"><h2>1 · CapEx vs OpEx</h2><p>Self-hosted HA means servers, UPS, disks, cooling. Five figures up front vs hundreds per month cloud OpEx.</p></article>
      <article className="quad"><h2>2 · Autoscale</h2><p>Physical boxes do not grow for 5× peaks. Kubernetes adds replicas. Idle metal cannot.</p></article>
      <article className="quad"><h2>3 · Automate</h2><p>GitHub → Docker Hub → DOKS. Self-host shifts a small team into rack and patch work.</p></article>
      <article className="quad"><h2>4 · Real 99.9%</h2><p>One back-room server is not HA. LB + multi-replica + managed DB standby is.</p></article>
    </div>
  </div>
  <div className="point">We keep <span className="gold">Windows tellers</span> on-site. We do not self-host the <span className="gold">API and ledger DB</span>.</div>
  <footer><span>cloud vs physical</span><span>06 / 18</span></footer>
    </>
  );
}
