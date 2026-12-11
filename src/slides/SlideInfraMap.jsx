export default function SlideInfraMap() {
  return (
    <>
<div className="kicker"><i></i>Figure 1 · infrastructure map</div>
  <h1>Labeled architecture (Singapore)</h1>
  <div className="fit">
    <div className="stage">
      <svg viewBox="0 0 1180 500" >
        {/* clients */}
        <rect x="16" y="16" width="210" height="230" rx="14" fill="#0e1a2b" stroke="#2f4a66"/>
        <text x="121" y="42" textAnchor="middle" fill="#3de0c5" fontSize="12" fontWeight="800">CLIENTS</text>
        <rect x="32" y="58" width="178" height="72" rx="10" fill="#132033" stroke="#3de0c5" strokeWidth="2"/>
        <rect x="44" y="72" width="20" height="36" rx="3" fill="none" stroke="#3de0c5" strokeWidth="2"/>
        <text x="121" y="88" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">React Native</text>
        <text x="121" y="108" textAnchor="middle" fill="#9db0c6" fontSize="11">Android · HTTPS</text>
        <rect x="32" y="146" width="178" height="72" rx="10" fill="#132033" stroke="#ffc857" strokeWidth="2"/>
        <rect x="44" y="164" width="24" height="18" rx="2" fill="none" stroke="#ffc857" strokeWidth="2"/>
        <rect x="50" y="186" width="12" height="6" rx="1" fill="#ffc857"/>
        <text x="121" y="176" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Windows</text>
        <text x="121" y="196" textAnchor="middle" fill="#9db0c6" fontSize="11">80 teller PCs</text>

        <rect x="250" y="16" width="210" height="230" rx="14" fill="#0e1a2b" stroke="#2f4a66"/>
        <text x="355" y="42" textAnchor="middle" fill="#3de0c5" fontSize="12" fontWeight="800">BRANCH EDGE</text>
        <rect x="266" y="58" width="178" height="72" rx="10" fill="#132033" stroke="#2f4a66"/>
        <text x="355" y="88" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Store and forward</text>
        <text x="355" y="108" textAnchor="middle" fill="#9db0c6" fontSize="11">queue if WAN fails</text>
        <rect x="266" y="146" width="178" height="72" rx="10" fill="#132033" stroke="#ffc857"/>
        <text x="355" y="176" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Site VPN</text>
        <text x="355" y="196" textAnchor="middle" fill="#9db0c6" fontSize="11">encrypted tunnel</text>

        <rect x="500" y="16" width="660" height="468" rx="14" fill="#0e1a2b" stroke="#ffc857" strokeWidth="2"/>
        <text x="830" y="44" textAnchor="middle" fill="#ffc857" fontSize="12" fontWeight="800">DIGITALOCEAN SINGAPORE · PRIVATE VPC</text>

        <rect x="524" y="60" width="612" height="44" rx="10" fill="#132033" stroke="#3de0c5" strokeWidth="2"/>
        <text x="830" y="88" textAnchor="middle" fill="#3de0c5" fontSize="14" fontWeight="800">Load Balancer · TLS · health checks</text>

        <rect x="524" y="122" width="612" height="128" rx="12" fill="#132033" stroke="#ffc857"/>
        <text x="830" y="146" textAnchor="middle" fill="#ffc857" fontSize="12" fontWeight="800">DOKS · Ubuntu nodes</text>
        <rect x="544" y="162" width="180" height="66" rx="10" fill="#0e1a2b" stroke="#3de0c5"/>
        <text x="634" y="190" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Go API pods</text>
        <text x="634" y="208" textAnchor="middle" fill="#9db0c6" fontSize="11">Docker images</text>
        <rect x="740" y="162" width="180" height="66" rx="10" fill="#0e1a2b" stroke="#3de0c5"/>
        <text x="830" y="190" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Replicas N..N+k</text>
        <text x="830" y="208" textAnchor="middle" fill="#9db0c6" fontSize="11">autoscale on peak</text>
        <rect x="936" y="162" width="180" height="66" rx="10" fill="#0e1a2b" stroke="#2f4a66"/>
        <text x="1026" y="190" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Workers / jobs</text>
        <text x="1026" y="208" textAnchor="middle" fill="#9db0c6" fontSize="11">async transfers</text>

        <rect x="524" y="272" width="292" height="70" rx="10" fill="#132033" stroke="#3de0c5"/>
        <text x="670" y="302" textAnchor="middle" fill="#3de0c5" fontSize="12" fontWeight="700">Managed PostgreSQL</text>
        <text x="670" y="322" textAnchor="middle" fill="#9db0c6" fontSize="11">primary</text>
        <rect x="844" y="272" width="292" height="70" rx="10" fill="#132033" stroke="#3de0c5"/>
        <text x="990" y="302" textAnchor="middle" fill="#3de0c5" fontSize="12" fontWeight="700">Standby / failover</text>
        <text x="990" y="322" textAnchor="middle" fill="#9db0c6" fontSize="11">cluster replica</text>

        <rect x="524" y="362" width="292" height="70" rx="10" fill="#132033" stroke="#2f4a66"/>
        <text x="670" y="392" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Registry · backups</text>
        <text x="670" y="412" textAnchor="middle" fill="#9db0c6" fontSize="11">separate copies</text>
        <rect x="844" y="362" width="292" height="70" rx="10" fill="#132033" stroke="#2f4a66"/>
        <text x="990" y="392" textAnchor="middle" fill="#f5f8fc" fontSize="12" fontWeight="700">Monitoring</text>
        <text x="990" y="412" textAnchor="middle" fill="#9db0c6" fontSize="11">CPU · errors · latency</text>

        {/* dashed paths stay in gutters only: never cross labels or card titles */}
        {/* customer HTTPS: gutter up, over the top, into LB */}
        <path className="dash teal" d="M226 94 H236 V6 H492 V82 H524" strokeWidth="3"/>
        {/* tellers into Site VPN */}
        <path className="dash gold slow" d="M226 182 H266" strokeWidth="3"/>
        {/* Site VPN out via right gutter into LB */}
        <path className="dash gold" d="M444 182 H480 V82 H524" strokeWidth="3"/>
        {/* internal cloud only: LB down to DOKS, pods down to DB */}
        <path className="dash teal slow" d="M830 104 V122" strokeWidth="3"/>
        <path className="dash teal" d="M634 250 V272" strokeWidth="2"/>
        <path className="dash teal slow" d="M830 250 V272" strokeWidth="2"/>

        <text x="355" y="268" textAnchor="middle" fill="#9db0c6" fontSize="11">Droplet / node = Ubuntu VM</text>
      </svg>
    </div>
  </div>
  <div className="point"><span className="gold">Droplet / node</span> = virtual machine. Pods run <span className="gold">Docker</span> images of the Go API behind the load balancer.</div>
  <footer><span>figure 1</span><span>07 / 18</span></footer>
    </>
  );
}
