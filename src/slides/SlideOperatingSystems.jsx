import { assetUrl } from '../assetUrl.js';

export default function SlideOperatingSystems() {
  return (
    <>
      <div className="kicker"><i></i>07 · operating systems</div>
      <h1>What we run, and why</h1>
      <div className="fit">
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>OS</th>
              <th>Kernel / design</th>
              <th>Licensing</th>
              <th>Why here</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>K8s nodes / API</th>
              <td>
                <div className="logo-cell">
                  <img src={assetUrl('logos/ubuntu.svg')} alt="Ubuntu" />
                  <span>Ubuntu Linux</span>
                </div>
              </td>
              <td>Monolithic Linux kernel</td>
              <td>Free / open source</td>
              <td>Container host · automate networking</td>
            </tr>
            <tr>
              <th>Branch tellers</th>
              <td>
                <div className="logo-cell">
                  <img src={assetUrl('logos/windows.svg')} alt="Windows" />
                  <span>Windows 10/11</span>
                </div>
              </td>
              <td>Hybrid NT kernel</td>
              <td>Commercial (owned)</td>
              <td>Existing PCs · staff already trained</td>
            </tr>
            <tr>
              <th>Customers</th>
              <td>
                <div className="logo-cell">
                  <img src={assetUrl('logos/android.svg')} alt="Android" />
                  <span>Android</span>
                </div>
              </td>
              <td>Linux-based sandbox</td>
              <td>Open core</td>
              <td>Case requirement · rural phone base</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="point">Compare by kernel, license, deployment context, and networking support.</div>
      <footer><span>operating systems</span><span>11 / 18</span></footer>
    </>
  );
}
