export default function SlideFailover() {
  return (
    <>
<div className="kicker"><i></i>09 · concept 2</div>
  <h1>No single point of failure</h1>
  <div className="fit">
    <div className="cards">
      <article className="card"><b>01 · APP</b><h2>Multi-replica pods</h2><p>If one Go pod or node fails, LB + Kubernetes keep serving healthy replicas.</p></article>
      <article className="card"><b>02 · DATA</b><h2>Primary + standby</h2><p>Managed PostgreSQL failover. Backups to separate storage. Restore drills.</p></article>
      <article className="card"><b>03 · SHIP</b><h2>Rolling updates</h2><p>New Docker Hub tags roll out. Bad release rolls back to the prior prod tag.</p></article>
    </div>
  </div>
  <div className="point">Cost: multi-replica + HA DB ≈ <span className="gold">+$180-250 / mo</span> vs a toy single node. Requirement: <span className="gold">99.9%</span>.</div>
  <footer><span>clustering · failover</span><span>13 / 18</span></footer>
    </>
  );
}
