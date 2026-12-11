/** day: pinned horizontal track of six timed panels under a sky band (demo: the cats' daily schedule from 07:00 to 21:00) (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day" aria-labelledby="day-title">
      <div className="dy-stage">
        <div className="dy-head">
          <h2 id="day-title" className="m-text-3">A day at Sill</h2>
          <p className="m-text">The same hours every day. Cats like a timetable more than they let on.</p>
        </div>
        <div className="dy-sky" aria-hidden="true">
          <div className="dy-disc" />
        </div>
        <div className="dy-rail">
          <ol className="dy-track" data-8b-items=":scope > li">
            <li className="dy-hour m-surface-5">
              <p className="dy-time">
                <time dateTime="07:00">07:00</time>
              </p>
              <h3 className="m-text-6">Breakfast</h3>
              <p className="m-text">Weighed portions from your own bag, noted in the evening letter.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1764576504536-dbdfa4cb1d9a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2F0JTIwZWF0aW5nJTIwYm93bHxlbnwxfDF8fHwxNzkxMjk4OTM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A ginger cat eating dry food from a bowl" width="1600" height="2400" loading="lazy" />
              </div>
            </li>
            <li className="dy-hour m-surface-3">
              <p className="dy-time">
                <time dateTime="09:30">09:30</time>
              </p>
              <h3 className="m-text-6">Window watch</h3>
              <p className="m-text">Blinds up, ledges warm. The sparrows arrive on schedule.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1599798361719-5149b29830c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2F0JTIwbG9va2luZyUyMG91dCUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxMjk4OTMyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="A tortoiseshell cat on a window sill looking out" width="1600" height="1067" loading="lazy" />
              </div>
            </li>
            <li className="dy-hour m-surface">
              <p className="dy-time">
                <time dateTime="12:00">12:00</time>
              </p>
              <h3 className="m-text-6">Play hour</h3>
              <p className="m-text">Feather wands and paper bags, one sitter per room, door closed.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1708979346051-e809d2059b32?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2F0JTIwcGxheWluZyUyMHRveXxlbnwxfDF8fHwxNzkxMjk4OTM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A cat crouching to pounce on a striped toy" width="1600" height="2400" loading="lazy" />
              </div>
            </li>
            <li className="dy-hour m-surface-7">
              <p className="dy-time">
                <time dateTime="14:00">14:00</time>
              </p>
              <h3 className="m-text-6">Long nap</h3>
              <p className="m-text">The house goes quiet. Nobody vacuums, nobody knocks.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1697716759638-7db291129c7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2F0JTIwc2xlZXBpbmd8ZW58MXwxfHx8MTc5MTI5ODkzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A tabby cat asleep on a red chair cushion" width="1600" height="2133" loading="lazy" />
              </div>
            </li>
            <li className="dy-hour m-surface-6">
              <p className="dy-time">
                <time dateTime="17:30">17:30</time>
              </p>
              <h3 className="m-text-6">Brushing</h3>
              <p className="m-text">Ten slow minutes, or one, depending on the cat.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1715962148526-560cf2da2aa9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIwYmVpbmclMjBicnVzaGVkfGVufDF8MXx8fDE3OTEyOTg5MzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A hand stroking a long-haired cat's head" width="1600" height="2400" loading="lazy" />
              </div>
            </li>
            <li className="dy-hour m-surface-2">
              <p className="dy-time">
                <time dateTime="21:00">21:00</time>
              </p>
              <h3 className="m-text-6">Lights low</h3>
              <p className="m-text">The night sitter takes the sofa downstairs. Every door checked twice.</p>
              <div className="m-photo dy-photo">
                <img src="https://images.unsplash.com/photo-1759455024831-ef131a04c6fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2F0JTIwbmlnaHQlMjBkYXJrfGVufDF8MXx8fDE3OTEyOTg5Mzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A black cat's yellow eyes in the dark" width="1600" height="2000" loading="lazy" />
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
