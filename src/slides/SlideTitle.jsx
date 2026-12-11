export default function SlideTitle() {
  return (
    <>
<div className="kicker"><i></i>MIT102 · final term proposal</div>
  <h1>Infrastructure Proposal</h1>
  <div className="fit">
    <div className="title-hero">
      <div style={{fontSize: '42px', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em'}}>
        Bayanihan Rural Bank
      </div>
      <div style={{fontSize: '24px', fontWeight: 700, color: 'var(--teal)', lineHeight: 1.25, maxWidth: '980px'}}>
        Mobile banking and cash transfer · infrastructure proposal
      </div>
      <div className="meta">
        DigitalOcean <span className="gold">Singapore</span> · Docker / Kubernetes · Go · React Native<br />
        GitHub → Docker Hub · Availability <span className="gold">99.9%</span> · Peaks <span className="gold">5×</span>
      </div>
      <div className="tagline">Why cloud beats a physical server core, how traffic moves, and how DevOps ships it without hand-built machines.</div>
    </div>
  </div>
  <footer><span>bayanihan · infrastructure proposal</span><span>01 / 18</span></footer>
  <aside className="notes"><p>Open with the bank, then the decision, the map, and the deploy pipeline.</p></aside>
    </>
  );
}
