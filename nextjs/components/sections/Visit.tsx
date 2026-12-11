/** visit: four numbered steps as a rising staircase of panels, a photo on the top step (demo: what happens on a first visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="vs-grid">
        <div className="vs-head">
          <h2 id="visit-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Your first visit</h2>
          <p className="m-text-7">Most cats settle on the second day. These four steps get them there sooner.</p>
          {" "}
          <svg className="m-curl vs-curl" viewBox="0 0 200 300" aria-hidden="true" data-8b-motion="curl">
            <path pathLength="1" d="M100 296 C58 236 38 158 90 110 C140 64 200 92 190 140 C181 184 121 186 115 146 C110 116 150 104 158 130" />
          </svg>
        </div>
        <article className="vs-step m-surface-4">
          <p className="vs-num">1</p>
          <h3 className="m-text-6">Meet first</h3>
          <p className="m-text">A free half-hour visit, with or without your cat. See the room, meet the sitter, ask everything.</p>
        </article>
        <article className="vs-step m-surface-5">
          <p className="vs-num">2</p>
          <h3 className="m-text-6">Bring home along</h3>
          <p className="m-text">A blanket or an old T-shirt that smells of you. It stays in the room for the whole stay.</p>
        </article>
        <article className="vs-step m-surface">
          <p className="vs-num">3</p>
          <h3 className="m-text-6">A soft first night</h3>
          <p className="m-text">Lights low, a sitter nearby and no new faces until morning. The first night costs nothing extra.</p>
        </article>
        <article className="vs-step m-surface-7">
          <div className="m-photo vs-photo" data-8b-motion="peek">
            <img src="https://images.unsplash.com/photo-1608228279688-495f6a3861a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjBjYXQlMjBwZWVraW5nfGVufDF8MXx8fDE3OTEyOTg5MzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A black cat peeking out from behind a wooden post" width="1600" height="2133" loading="lazy" />
          </div>
          <p className="vs-num">4</p>
          <h3 className="m-text-6">Letters start</h3>
          <p className="m-text">The first evening letter arrives the same day, usually with a cat peeking out from somewhere.</p>
        </article>
      </div>
    </section>
  );
}
