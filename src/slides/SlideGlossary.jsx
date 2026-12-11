export default function SlideGlossary() {
  return (
    <>
<div className="kicker"><i></i>Glossary</div>
  <h1>Terms used in this proposal</h1>
  <div className="fit">
    <div className="glossary-grid">
      <div className="g-item"><h2>Droplet / node</h2><p>A <b>virtual machine</b>. Same idea as EC2 on Amazon Web Services (AWS).</p></div>
      <div className="g-item"><h2>Docker / Docker Hub</h2><p>Package images · store tags for test, staging, prod.</p></div>
      <div className="g-item"><h2>Kubernetes (DOKS)</h2><p>Runs and scales containers. Adds replicas when load rises.</p></div>
      <div className="g-item"><h2>GitHub</h2><p>Source control and CI entry point for the pipeline.</p></div>
      <div className="g-item"><h2>Region / Singapore</h2><p>Where the data centers sit for this project.</p></div>
      <div className="g-item"><h2>Load balancer</h2><p>Front door that spreads traffic and skips unhealthy targets.</p></div>
      <div className="g-item"><h2>Amazon Web Services (AWS)</h2><p>Amazon’s cloud. Deferred for v1; Singapore if adopted later.</p></div>
      <div className="g-item"><h2>Zero-trust</h2><p>Verify every request. Do not trust “inside” alone.</p></div>
    </div>
  </div>
  <footer><span>glossary</span><span>17 / 18</span></footer>
    </>
  );
}
