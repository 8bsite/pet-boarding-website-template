import type { CSSProperties } from 'react';
import PausableScreen from '@/components/ui/PausableScreen';

/** opening: two screens: a grid of colour panels with headline, photo, intro, price and buttons, then a facade of twelve coloured windows (demo: twelve rooms, five with cats) (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <PausableScreen className="op-s1">
        <div className="op-grid">
          <div className="op-cell op-a">
            <div className="op-panel m-surface">
              <h1 id="opening-title" className="m-text-2 op-title">Rooms with a view, for cats.</h1>
            </div>
          </div>
          <div className="op-cell op-b">
            <div className="op-panel m-surface-5">
              <div className="m-photo op-photo">
                <img srcSet="https://images.unsplash.com/photo-1601850844626-3d1650562a43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmxhY2slMjBjYXQlMjBsb29raW5nJTIwdXB8ZW58MXwxfHx8MTc5MTI5ODkzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60 360w, https://images.unsplash.com/photo-1601850844626-3d1650562a43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmxhY2slMjBjYXQlMjBsb29raW5nJTIwdXB8ZW58MXwxfHx8MTc5MTI5ODkzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60 530w" sizes="(max-width: 767px) 120px, 41vw" src="https://images.unsplash.com/photo-1601850844626-3d1650562a43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmxhY2slMjBjYXQlMjBsb29raW5nJTIwdXB8ZW58MXwxfHx8MTc5MTI5ODkzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A black cat in profile against a warm terracotta wall" width="1600" height="2000" fetchPriority="high" />
              </div>
              <p className="m-text-4 op-ledge">Room 4 · Olive, staying nine nights</p>
            </div>
          </div>
          <div className="op-cell op-c">
            <div className="op-panel m-surface-3">
              <p className="m-text-7">Twelve single rooms in a quiet house in Utrecht, each with a deep window ledge over the courtyard. Sitters in the house day and night.</p>
            </div>
          </div>
          <div className="op-cell op-d">
            <div className="op-panel m-surface-4">
              <p className="m-text-4">From €31 a night, one cat per room</p>
              {" "}
              <svg className="m-curl op-curl" viewBox="0 0 200 300" aria-hidden="true">
                <path pathLength="1" d="M100 296 C58 236 38 158 90 110 C140 64 200 92 190 140 C181 184 121 186 115 146 C110 116 150 104 158 130" />
              </svg>
              {" "}
              <div className="op-actions">
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Book a stay</span>
                </a>
                {" "}
                <a className="m-link" href="#rooms">See the rooms</a>
              </div>
            </div>
          </div>
          <div className="op-cell op-e">
            <div className="op-panel m-surface-2">
              <p className="m-text-4">Winter holidays</p>
              <p className="m-text">Christmas and New Year rooms are open for booking.</p>
              {" "}
              <a className="m-link" href="#contact">Ask for dates</a>
            </div>
          </div>
        </div>
      </PausableScreen>
      <div className="op-s2">
        <div className="op-ink" aria-hidden="true">
          <svg className="op-ink__hill" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path d="M0 1000 V200 C70 200 150 26 370 12 C560 2 640 150 810 168 C900 177 960 180 1000 180 V1000 Z" />
          </svg>
          {" "}
          <svg className="m-curl op-ink__curl" viewBox="0 0 200 300" aria-hidden="true">
            <path pathLength="1" d="M100 296 C58 236 38 158 90 110 C140 64 200 92 190 140 C181 184 121 186 115 146 C110 116 150 104 158 130" />
          </svg>
        </div>
        <div className="op-s2__text">
          <h2 className="m-text-3">Twelve rooms, twelve windows.</h2>
          <p className="m-text-7">Every room is built around its window: a ledge forty centimetres deep, a radiator shelf for winter and a view of the linden in the courtyard. The lamps go on at seven.</p>
          {" "}
          <a className="m-link" href="#rooms">Walk through the rooms</a>
        </div>
        <ol className="op-house" aria-label="The twelve rooms" data-8b-items=":scope > li" data-8b-fixed="12">
          <li className="op-win op-win--plain m-surface" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">1 · Ledge</span>
          </li>
          <li className="op-win m-surface-4" style={{ '--opening-li-op-win-clippath-2-from': "99.9993%" } as CSSProperties}>
            <div className="m-photo op-win__photo">
              <img src="https://images.unsplash.com/photo-1680428789174-a09a0c8a45a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2F0JTIwd2luZG93JTIwc2lsbHxlbnwxfDF8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A cat on the outside sill of a window among potted plants" width="1600" height="2843" loading="lazy" />
            </div>
            <span className="m-text-4 op-win__label">2 · Pip</span>
          </li>
          <li className="op-win op-win--plain m-surface-3" style={{ '--opening-li-op-win-clippath-2-from': "99.9993%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">3 · Tower</span>
          </li>
          <li className="op-win op-win--plain m-surface-8" style={{ '--opening-li-op-win-clippath-2-from': "99.9997%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">4 · Ledge</span>
          </li>
          <li className="op-win op-win--plain m-surface-6" style={{ '--opening-li-op-win-clippath-2-from': "99.9997%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">5 · Burrow</span>
          </li>
          <li className="op-win m-surface-7" style={{ '--opening-li-op-win-clippath-2-from': "99.9997%" } as CSSProperties}>
            <div className="m-photo op-win__photo">
              <img src="https://images.unsplash.com/photo-1661258580619-8b6d93b02083?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIwbG9va2luZyUyMG91dCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMjk4OTMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A white cat looking out between open shutters" width="1600" height="1067" loading="lazy" />
            </div>
            <span className="m-text-4 op-win__label">6 · Moss</span>
          </li>
          <li className="op-win m-surface-5" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <div className="m-photo op-win__photo">
              <img src="https://images.unsplash.com/photo-1707084889603-c84a0ae3eb5e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2F0JTIwd2luZG93JTIwc2lsbHxlbnwxfDF8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A tabby cat sitting upright on a window sill" width="1600" height="1876" loading="lazy" />
            </div>
            <span className="m-text-4 op-win__label">7 · Bruno</span>
          </li>
          <li className="op-win op-win--plain m-surface-2" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">8 · Tower</span>
          </li>
          <li className="op-win op-win--plain m-surface-7" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">9 · Ledge</span>
          </li>
          <li className="op-win m-surface" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <div className="m-photo op-win__photo">
              <img src="https://images.unsplash.com/photo-1664731638140-8d58cd3d8c23?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2F0JTIwbG9va2luZyUyMG91dCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMjk4OTMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A ginger cat in a lit window beside a lamp" width="1600" height="1067" loading="lazy" />
            </div>
            <span className="m-text-4 op-win__label">10 · Mochi</span>
          </li>
          <li className="op-win op-win--plain m-surface-5" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <span className="m-text-4 op-win__label">11 · Burrow</span>
          </li>
          <li className="op-win m-surface-8" style={{ '--opening-li-op-win-clippath-2-from': "100%" } as CSSProperties}>
            <div className="m-photo op-win__photo">
              <img src="https://images.unsplash.com/photo-1780062611008-5c9e5029293b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2F0JTIwd2luZG93JTIwc2lsbHxlbnwxfDF8fHwxNzkxMjk4OTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A white and grey cat sitting on a window ledge" width="1600" height="2133" loading="lazy" />
            </div>
            <span className="m-text-4 op-win__label">12 · Saar</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
