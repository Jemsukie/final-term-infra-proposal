export default function SlideCosting() {
  return (
    <>
<div className="kicker"><i></i>11 · costing</div>
  <h1>Monthly cloud estimate (USD)</h1>
  <div className="fit">
    <table>
      <thead><tr><th>Item</th><th>What</th><th>Role</th><th>Est. / mo</th></tr></thead>
      <tbody>
        <tr><th>Load balancer</th><td>TLS front door</td><td>Peaks / HA</td><td>$15</td></tr>
        <tr><th>DOKS nodes ×3</th><td>Ubuntu VMs for K8s</td><td>Run Docker/Go pods</td><td>$180</td></tr>
        <tr><th>Managed DB (HA)</th><td>PostgreSQL + standby</td><td>Failover + backups</td><td>$120</td></tr>
        <tr><th>Registry / Spaces</th><td>Docker Hub + backups</td><td>DevOps + recovery</td><td>$25</td></tr>
        <tr><th>Peak burst</th><td>Extra capacity</td><td>5× load</td><td>$50</td></tr>
        <tr><th>Monitoring</th><td>Metrics + alerts</td><td>Ops</td><td>$10</td></tr>
        <tr><th><span className="gold">Steady total</span></th><td colspan="2">Cloud OpEx (excludes staff time)</td><td><span className="gold">~$400-450</span></td></tr>
      </tbody>
    </table>
  </div>
  <div className="point">Self-hosted HA CapEx is five figures up front. Automation keeps monthly cloud spend predictable.</div>
  <footer><span>planning figures</span><span>15 / 18</span></footer>
    </>
  );
}
