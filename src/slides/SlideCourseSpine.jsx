export default function SlideCourseSpine() {
  return (
    <>
<div className="kicker"><i></i>03 · course spine</div>
  <h1>Still operating systems and networking</h1>
  <div className="fit">
    <div className="cards">
      <article className="card"><b>01 · OS</b><h2>Kernels and packaging</h2><p>Ubuntu on cloud nodes · Windows on tellers · Android on phones. Docker packages the API (virtualization concept).</p></article>
      <article className="card"><b>02 · NET</b><h2>Paths and trust</h2><p>Load balancer · private VPC · branch VPN · HTTPS edge. Segmentation and zero-trust habits.</p></article>
      <article className="card"><b>03 · HA</b><h2>Many machines, one service</h2><p>Kubernetes replicas · failover · monitoring. Same reliability ideas as clustering in the course.</p></article>
    </div>
  </div>
  <div className="point">Stack and CI/CD are the <span className="gold">automation layer</span>. The graded story stays OS choice, HA networking, and honest cost.</div>
  <footer><span>MIT102 scope</span><span>04 / 18</span></footer>
    </>
  );
}
