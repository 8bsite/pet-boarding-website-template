'use client';

import { useState, type FormEvent } from 'react';

/**
 * The booking form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" action="#" method="post" noValidate onSubmit={submit}>
      <h2 id="contact-title" className="m-text-3">Book a room</h2>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field ct-short">
        <span className="m-field__label">Cat's name</span>
        <input className="m-field__input" name="cat" type="text" />
      </label>
      {" "}
      <label className="m-field ct-short">
        <span className="m-field__label">Arrival</span>
        <input className="m-field__input" name="arrival" type="date" />
      </label>
      {" "}
      <label className="m-field ct-short">
        <span className="m-field__label">Departure</span>
        <input className="m-field__input" name="departure" type="date" />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Room</span>
        <select className="m-field__input" name="room">
          <option>Not sure yet</option>
          <option>The Ledge</option>
          <option>The Tower</option>
          <option>The Burrow</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Anything we should know</span>
        <textarea className="m-field__input" name="notes" rows={3} />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Ask for a room</span>
        </button>
        {" "}
        <p className="m-text ct-status" role="status" hidden={!sent}>Thank you. A sitter answers within one working day.</p>
      </div>
    </form>
  );
}
