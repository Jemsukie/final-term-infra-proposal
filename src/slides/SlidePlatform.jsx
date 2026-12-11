export default function SlidePlatform() {
  return (
    <>
<div className="kicker"><i></i>04 · platform</div>
  <h1>DigitalOcean first · AWS later · physical core rejected</h1>
  <div className="fit">
    <table>
      <thead><tr><th>Option</th><th>Strength</th><th>Weakness here</th><th>Verdict</th></tr></thead>
      <tbody>
        <tr><th>Physical self-host</th><td>Own the metal</td><td>CapEx · hard 5× · no easy autoscale</td><td>Reject as primary core</td></tr>
        <tr><th>AWS (Amazon Web Services)</th><td>Deep services · Singapore region</td><td>Heavier for v1</td><td>Later growth option</td></tr>
        <tr><th>DigitalOcean</th><td>DOKS, LB, managed DB · <span className="gold">Singapore</span></td><td>Fewer niche bank tools than AWS</td><td><span className="gold">Primary</span></td></tr>
      </tbody>
    </table>
  </div>
  <div className="point">Servers run in <span className="gold">Singapore</span>. Amazon Web Services (AWS) stays a named alternative (also Singapore if adopted later).</div>
  <footer><span>server country · Singapore</span><span>05 / 18</span></footer>
    </>
  );
}
