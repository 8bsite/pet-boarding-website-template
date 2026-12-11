/** letters: three short notes in a handwriting font with photos (demo: the evening letters sitters send to owners); works as testimonials */
export default function Letters() {
  return (
    <section id="letters" data-8b-section="letters" aria-labelledby="letters-title">
      <div className="lt-grid">
        <div className="lt-intro">
          <h2 id="letters-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">A letter every evening</h2>
          <p className="m-text-7">At half past six your cat's sitter writes to you: what was eaten, where the nap happened, one photo. No app to install, just an email you will want to keep.</p>
          {" "}
          <svg className="m-curl" viewBox="0 0 200 300" aria-hidden="true" data-8b-motion="curl">
            <path pathLength="1" d="M100 296 C58 236 38 158 90 110 C140 64 200 92 190 140 C181 184 121 186 115 146 C110 116 150 104 158 130" />
          </svg>
        </div>
        <div className="lt-list" data-8b-items=":scope > article">
          <article className="lt-letter m-surface-4">
            <div className="m-photo lt-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1714965577457-af3fedbcd8b8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNhdCUyMHN1bmJhdGhpbmd8ZW58MXwxfHx8MTc5MTI5ODk0MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A black cat dozing in the sun" width="1600" height="2133" loading="lazy" />
            </div>
            <div className="lt-body">
              <p className="m-text-4">Tuesday, 18:40 · Room 4</p>
              <p className="m-text-5">Dear Ana, Olive finished her breakfast and most of the afternoon sun. She has claimed the second shelf and will not discuss it. Purred at the sparrows, quietly.</p>
              <p className="m-text-5 lt-sign">Noor</p>
            </div>
          </article>
          <article className="lt-letter m-surface-8">
            <div className="m-photo lt-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1613064504039-bb89104af499?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIwc2xlZXBpbmd8ZW58MXwxfHx8MTc5MTI5ODkzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A Siamese cat asleep across a yellow cushion" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="lt-body">
              <p className="m-text-4">Wednesday, 18:35 · Room 10</p>
              <p className="m-text-5">Mochi spent an hour on the ledge reviewing the sparrows. He has opinions. Asleep against the radiator from nine.</p>
              <p className="m-text-5 lt-sign">Jasper</p>
            </div>
          </article>
          <article className="lt-letter m-surface-7">
            <div className="m-photo lt-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1649365231622-d774ce10a140?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIwc3VuYmF0aGluZ3xlbnwxfDF8fHwxNzkxMjk4OTQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A ginger and white cat resting on a stone wall at sunset" width="1600" height="2400" loading="lazy" />
            </div>
            <div className="lt-body">
              <p className="m-text-4">Thursday, 18:50 · Room 7</p>
              <p className="m-text-5">Bruno let me brush him today. Three whole minutes. We are both very proud of ourselves.</p>
              <p className="m-text-5 lt-sign">Ilse</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
