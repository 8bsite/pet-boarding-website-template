import type { CSSProperties } from 'react';

/** courtyard: one photo cut into six window panes by black mullions, with heading, text, a three-item list and a second photo with caption (demo: the courtyard view) (animation: scene:courtyard) */
export default function Courtyard() {
  return (
    <section id="courtyard" data-8b-section="courtyard" aria-labelledby="courtyard-title">
      <div className="cy-grid">
        <div className="cy-window">
          <div className="cy-pane" style={{ '--c': "0", '--r': "0", '--mc': "0", '--mr': "0" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="The courtyard: two brick wings, a lawn and trees" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
          <div className="cy-pane" style={{ '--c': "1", '--r': "0", '--mc': "1", '--mr': "0" } as CSSProperties} aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
          <div className="cy-pane" style={{ '--c': "2", '--r': "0", '--mc': "0", '--mr': "1" } as CSSProperties} aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
          <div className="cy-pane" style={{ '--c': "0", '--r': "1", '--mc': "1", '--mr': "1" } as CSSProperties} aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
          <div className="cy-pane" style={{ '--c': "1", '--r': "1", '--mc': "0", '--mr': "2" } as CSSProperties} aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
          <div className="cy-pane" style={{ '--c': "2", '--r': "1", '--mc': "1", '--mr': "2" } as CSSProperties} aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1767371051716-c060c61f73f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBjb3VydHlhcmQlMjBicmljayUyMGhvdXNlc3xlbnwxfDB8fHwxNzkxMjk5MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1190&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
            <span className="cy-tint" />
          </div>
        </div>
        <div className="cy-text m-surface-7">
          <h2 id="courtyard-title" className="m-text-3">Every window faces the courtyard</h2>
          <p className="m-text">No street side, no traffic, no dogs walking past. Between the two brick wings there is a lawn, a linden and a wall of ivy that turns red in October.</p>
          <ul className="m-text-4">
            <li>A linden tree, sixty years old</li>
            <li>A feeder, refilled at seven</li>
            <li>Ivy that turns red in October</li>
          </ul>
        </div>
        <figure className="cy-birds m-surface-8">
          <div className="m-photo">
            <img src="https://images.unsplash.com/photo-1733516858066-324f793bec01?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmlyZCUyMGZlZWRlciUyMGdhcmRlbnxlbnwxfDB8fHwxNzkxMjk5MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="Two sparrows on a bird feeder" width="1600" height="1067" loading="lazy" />
          </div>
          <figcaption className="m-text-4">
            <p>The sparrows arrive at six. The ledges fill up at five past.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
