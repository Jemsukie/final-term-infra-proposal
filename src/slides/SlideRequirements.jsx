export default function SlideRequirements() {
  return (
    <>
<div className="kicker"><i></i>01 · requirements</div>
  <h1>What must be true for Bayanihan</h1>
  <div className="fit">
    <div className="grid4">
      <article className="quad"><h2>Scale</h2><p>80 branches · 400,000 customers · Android phones and Windows tellers</p></article>
      <article className="quad"><h2>Availability</h2><p>At least <b className="gold">99.9%</b> uptime (~8.7 hours downtime / year max)</p></article>
      <article className="quad"><h2>Peaks and links</h2><p>Month-end ~5× normal · some branches have unreliable WAN</p></article>
      <article className="quad"><h2>Constraints</h2><p>Protect money and personal data · small IT team · limited budget</p></article>
    </div>
  </div>
  <div className="point">Rule for this proposal: every design choice maps to availability, scalability, offline tolerance, or security.</div>
  <footer><span>case study</span><span>02 / 18</span></footer>
    </>
  );
}
