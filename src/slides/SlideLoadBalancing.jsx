export default function SlideLoadBalancing() {
  return (
    <>
<div className="kicker"><i></i>08 · concept 1</div>
  <h1>Load balancing + autoscale</h1>
  <div className="fit">
    <div className="chart-wrap">
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div className="bar-row"><div className="bar-label">Normal day</div><div className="bar normal">1×</div></div>
        <div className="bar-row"><div className="bar-label">Month-end</div><div className="bar peak">5× peak</div></div>
        <p className="tiny">LB spreads traffic. Kubernetes HPA adds Go API replicas when load rises.</p>
      </div>
      <div className="legend">
        <h2>Problem</h2>
        <p>One process or one physical box melts at remittance peaks.</p>
        <h2>Cost</h2>
        <p><span className="cost-pill">~$15 / mo LB</span> plus burst (~$40-80 amortized)</p>
        <h2>Requirement</h2>
        <p className="gold">Scalability</p>
      </div>
    </div>
  </div>
  <div className="point">Physical self-host buys peak capacity forever. We rent peak capacity only when needed.</div>
  <footer><span>load balancing</span><span>12 / 18</span></footer>
    </>
  );
}
