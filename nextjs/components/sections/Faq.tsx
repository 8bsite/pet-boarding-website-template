/** faq: questions and answers (native <details>) beside a heading panel with a phone link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid">
        <div className="fq-head m-surface-3">
          <h2 id="faq-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Questions owners ask</h2>
          <p className="m-text">Something else? Call the house, a sitter always picks up: <a data-8b-placeholder="phone" className="m-link" href="tel:+31300000000">+31 30 000 0000</a></p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Which vaccinations are needed?</summary>
            <p className="m-text fq-a">Cat flu and feline panleukopenia, given at least two weeks before arrival. Bring the passport on the first day; we copy it and give it back.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Can two cats share a room?</summary>
            <p className="m-text fq-a">Yes, if they live together at home. The Ledge and the Tower fit two; the second cat pays half.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">What about medication?</summary>
            <p className="m-text fq-a">Pills, drops and insulin are given at no extra cost. Write the schedule on the booking form and bring enough for the whole stay.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">Is there a minimum stay?</summary>
            <p className="m-text fq-a">Two nights. On weekdays we also take day guests from eight to six, for owners who are moving house or renovating.</p>
          </details>
          <details className="fq-item m-surface-4">
            <summary className="m-text-6">When can I drop off and pick up?</summary>
            <p className="m-text fq-a">Every day from 8:00 to 11:00 and from 17:00 to 19:00. On Sundays only in the evening.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
