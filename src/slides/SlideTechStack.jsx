import { assetUrl } from '../assetUrl.js';

export default function SlideTechStack() {
  return (
    <>
      <div className="kicker"><i></i>06 · tech stack</div>
      <h1>Application and infrastructure stack</h1>
      <div className="fit">
        <div className="stack-grid">
          <article className="stack-card">
            <b>MOBILE</b>
            <div className="logo-row">
              <img src={assetUrl('logos/react.svg')} alt="React" />
              <h2>React Native</h2>
            </div>
            <p>Android customer app. Client OS from the case.</p>
          </article>
          <article className="stack-card">
            <b>API</b>
            <div className="logo-row">
              <img src={assetUrl('logos/go.svg')} alt="Go" />
              <h2>Go</h2>
            </div>
            <p>Lean binaries for containers. Spring Boot is a valid alternate.</p>
          </article>
          <article className="stack-card">
            <b>CONTAINERS</b>
            <div className="logo-row">
              <img src={assetUrl('logos/docker.svg')} alt="Docker" />
              <h2>Docker</h2>
            </div>
            <p>Same image in test, staging, and prod. Packaging / virtualization.</p>
          </article>
          <article className="stack-card">
            <b>ORCHESTRATION</b>
            <div className="logo-row">
              <img src={assetUrl('logos/kubernetes.svg')} alt="Kubernetes" />
              <h2>Kubernetes (DOKS)</h2>
            </div>
            <p>Replicas, health checks, autoscale for 5× peaks in Singapore.</p>
          </article>
          <article className="stack-card">
            <b>DATA</b>
            <div className="logo-row">
              <img src={assetUrl('logos/postgresql.svg')} alt="PostgreSQL" />
              <h2>PostgreSQL</h2>
            </div>
            <p>Managed HA primary + standby in the private VPC.</p>
          </article>
          <article className="stack-card">
            <b>CLOUD + SOURCE</b>
            <div className="logo-row">
              <img src={assetUrl('logos/digitalocean.svg')} alt="DigitalOcean" />
              <img src={assetUrl('logos/github.svg')} alt="GitHub" />
              <h2>DO + GitHub</h2>
            </div>
            <p>Singapore region. Code on GitHub. Images on Docker Hub.</p>
          </article>
        </div>
      </div>
      <div className="point">Each tool maps to an OS or networking job: client OS, server OS, containers, scale, data, and deploy path.</div>
      <footer><span>tech stack</span><span>09 / 18</span></footer>
    </>
  );
}
