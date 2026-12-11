import type { CSSProperties } from 'react';

/** rooms: room types as panels of different shapes, each with photo, text and price per night, plus an "every room has" list (demo: Ledge, Tower, Burrow) (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rm-grid">
        <div className="rm-head m-surface-6">
          <h2 id="rooms-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Three shapes of room</h2>
          <p className="m-text">Cats choose rooms the way they choose boxes. Tell us whether yours watches, climbs or hides, and we give it the room that fits.</p>
        </div>
        <article className="rm-room rm-ledge m-surface-7">
          <div className="m-photo">
            <img src="https://images.unsplash.com/photo-1681741179058-e8a7a7cf77a9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2F0JTIwbG9va2luZyUyMG91dCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMjk4OTMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A ginger cat on a window ledge looking out at the city" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="rm-body">
            <h3 className="m-text-6 rm-name">The Ledge</h3>
            <p className="m-text">For watchers. A two-metre ledge at sitting height, a hammock under the sill and the best view of the bird feeder.</p>
            <p className="rm-price">
              <strong>€34</strong>
              <span className="m-text-4">a night · fits two siblings</span>
            </p>
          </div>
        </article>
        <article className="rm-room rm-tower m-surface-3">
          <div className="m-photo">
            <img src="https://images.unsplash.com/photo-1687417960535-46e2faed40c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2F0JTIwb24lMjBzaGVsZnxlbnwxfDF8fHwxNzkxMjk4OTMzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A cat sitting on a shelf in a tall wooden shelving unit" width="1600" height="2844" loading="lazy" />
          </div>
          <div className="rm-body">
            <h3 className="m-text-6 rm-name" style={{ '--len': "9" } as CSSProperties}>The Tower</h3>
            <p className="m-text">For climbers. Five shelves up to the ceiling, a lookout box at the top and a rope to get there.</p>
            <p className="rm-price">
              <strong>€39</strong>
              <span className="m-text-4">a night · fits two siblings</span>
            </p>
          </div>
        </article>
        <article className="rm-room rm-burrow m-surface-2">
          <div className="m-photo">
            <img src="https://images.unsplash.com/photo-1663022374632-385813867095?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIwaW4lMjBib3h8ZW58MXwwfHx8MTc5MTI5ODkzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A kitten peeking over the edge of a box" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="rm-body">
            <h3 className="m-text-6 rm-name">The Burrow</h3>
            <p className="m-text">For shy cats and first nights. Low ceiling, a covered bed, a window at floor level and dimmed light.</p>
            <p className="rm-price">
              <strong>€31</strong>
              <span className="m-text-4">a night</span>
            </p>
          </div>
        </article>
        <div className="rm-every m-surface-8">
          <h3 className="m-text-6">Every room has</h3>
          <ul className="m-text">
            <li>its own window and fresh-air vent</li>
            <li>a heated ledge from October</li>
            <li>your cat's bowls and blanket</li>
            <li>a sitter who knows its name</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
