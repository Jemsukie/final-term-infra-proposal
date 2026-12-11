export default function SlideClose() {
  return (
    <>
<div className="kicker"><i></i>Proposal close</div>
  <h1>One coherent design</h1>
  <div className="fit">
    <div className="cards">
      <article className="card"><b>PLATFORM</b><h2>Cloud · Singapore</h2><p>DigitalOcean DOKS, Dockerized Go API, managed HA DB, LB, VPC/VPN.</p></article>
      <article className="card"><b>EDGE</b><h2>RN + Windows</h2><p>React Native on Android · Windows tellers with queue + VPN.</p></article>
      <article className="card"><b>SHIP</b><h2>GitHub → Hub → DOKS</h2><p>test · staging · prod tags. Automate instead of rack metal.</p></article>
    </div>
  </div>
  <div className="point">Own the branch PCs. Automate the core. Stay inside MIT102: OS, networking, HA, honest cost (~$400-450 / mo).</div>
  <footer><span>bayanihan · infrastructure proposal</span><span>18 / 18</span></footer>
    </>
  );
}
