/** sitters: team of four: portraits behind coloured ledges at stepped heights, name and role on each ledge */
export default function Sitters() {
  return (
    <section id="sitters" data-8b-section="sitters" aria-labelledby="sitters-title">
      <div className="st-head">
        <h2 id="sitters-title" className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Four people, always in the house</h2>
        <p className="m-text">No rota app, no agency staff. Each sitter has their own rooms and stays with your cat for the whole booking.</p>
      </div>
      <ul className="st-list" data-8b-items=":scope > li">
        <li className="st-person">
          <div className="m-surface-7">
            <div className="m-photo st-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1776715823253-d0ea2eb4b319?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29tYW4lMjBob2xkaW5nJTIwY2F0fGVufDF8MXx8fDE3OTEyOTg5Mzl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Noor in a grey coat with a calico cat on her lap" width="1600" height="2492" loading="lazy" />
            </div>
            <div className="st-ledge">
              <h3 className="m-text-6">Noor</h3>
              <p className="m-text">Night shift. Reads aloud to the nervous ones.</p>
            </div>
          </div>
        </li>
        <li className="st-person">
          <div className="m-surface">
            <div className="m-photo st-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1751402985454-b0d819ad972c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFuJTIwaG9sZGluZyUyMGNhdHxlbnwxfDF8fHwxNzkxMjk4OTQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Jasper holding a small kitten to his chin" width="1600" height="2844" loading="lazy" />
            </div>
            <div className="st-ledge">
              <h3 className="m-text-6">Jasper</h3>
              <p className="m-text">Mornings and medicine. Gives a pill in four seconds.</p>
            </div>
          </div>
        </li>
        <li className="st-person">
          <div className="m-surface-4">
            <div className="m-photo st-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1772723246509-63d23da29f6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdvbWFuJTIwaG9sZGluZyUyMGNhdHxlbnwxfDF8fHwxNzkxMjk4OTM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Ilse holding a tabby cat against a red wall" width="1600" height="2399" loading="lazy" />
            </div>
            <div className="st-ledge">
              <h3 className="m-text-6">Ilse</h3>
              <p className="m-text">Grooming and letters. Writes most of them.</p>
            </div>
          </div>
        </li>
        <li className="st-person">
          <div className="m-surface-3">
            <div className="m-photo st-photo" data-8b-motion="peek">
              <img src="https://images.unsplash.com/photo-1774513149166-5b10650e45ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWFuJTIwaG9sZGluZyUyMGNhdHxlbnwxfDF8fHwxNzkxMjk4OTQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Daan holding a black and white cat by a window" width="1600" height="2134" loading="lazy" />
            </div>
            <div className="st-ledge">
              <h3 className="m-text-6">Daan</h3>
              <p className="m-text">Owner. Built every shelf in the house.</p>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}
