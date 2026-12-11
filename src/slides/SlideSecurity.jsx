export default function SlideSecurity() {
  return (
    <>
<div className="kicker"><i></i>10 · concept 3</div>
  <h1>Segmentation, VPN, zero-trust habits</h1>
  <div className="fit">
    <div className="cards">
      <article className="card"><b>SEGMENT</b><h2>Private VPC</h2><p>API pods and database stay private. Public internet hits only the TLS load balancer.</p></article>
      <article className="card"><b>VPN</b><h2>Branch tunnels</h2><p>Teller traffic is encrypted. Café Wi-Fi is never trusted just because it can reach the bank.</p></article>
      <article className="card"><b>VERIFY</b><h2>Zero-trust habit</h2><p>Authenticate every session. Least privilege. No flat inside-equals-safe network.</p></article>
    </div>
  </div>
  <div className="point">Requirement: <span className="gold">protect money and personal data</span>. Cost is mostly engineering discipline.</div>
  <footer><span>VPN · segmentation</span><span>14 / 18</span></footer>
    </>
  );
}
