import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: booking form framed by four contact panels: Call, Visit, Hours, Write (phone, address, opening hours, email are placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-grid">
        <div className="ct-side ct-call m-surface">
          <p className="m-text-3 ct-label" aria-hidden="true" style={{ '--len': "4" } as CSSProperties}>Call</p>
          <div className="ct-detail">
            <p className="m-text-4">Phone, daily 8–20</p>
            <p className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+31300000000">+31 30 000 0000</a>
            </p>
          </div>
        </div>
        <div className="ct-side ct-visit m-surface-7">
          <p className="m-text-3 ct-label" aria-hidden="true">Visit</p>
          <address className="ct-detail">
            <span className="m-text-4">Address</span>
            {" "}
            <span className="m-text">Example Street 1, 3500 AA Utrecht. Ring the green bell.</span>
          </address>
        </div>
        <div className="ct-form m-surface-4">
          <ContactForm />
        </div>
        <div className="ct-side ct-hours m-surface-8">
          <p className="m-text-3 ct-label" aria-hidden="true">Hours</p>
          <div className="ct-detail">
            <span className="m-text-4">Drop-off and pick-up</span>
            {" "}
            <span className="m-text">8:00–11:00 and 17:00–19:00. Sundays evening only.</span>
          </div>
        </div>
        <div className="ct-side ct-write m-surface-5">
          <p className="m-text-3 ct-label" aria-hidden="true" style={{ '--len': "5" } as CSSProperties}>Write</p>
          <div className="ct-detail">
            <p className="m-text-4">Email</p>
            <p className="m-text">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@sill.example">hello@sill.example</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
