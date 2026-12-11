import type { CSSProperties } from 'react';

/** quiet: four rules or promises as panels with one big word each (demo: No dogs, One cat, Own air, Vet close) (animation: scene:quiet) */
export default function Quiet() {
  return (
    <section id="quiet" data-8b-section="quiet" aria-labelledby="quiet-title">
      <div className="qt-head">
        <h2 id="quiet-title" className="m-text-3">A quiet house, by rule</h2>
        <p className="m-text">Stress is what makes cats ill on holiday. So the house is run for silence, distance and fresh air, and four rules are never bent.</p>
      </div>
      <ul className="qt-rules" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="qt-rule m-surface-7" style={{ '--quiet-li-qt-rule-rotate-from': "-7deg", '--quiet-li-qt-rule-translate-from': "34px", '--quiet-li-qt-rule-translate-from-2': "-50px", '--quiet-li-qt-rule-backgroundcolor-to': "128", '--quiet-li-qt-rule-backgroundcolor-to-2': "168", '--quiet-li-qt-rule-backgroundcolor-to-3': "155", '--quiet-li-qt-rule-rotate-from-m': "-3.15deg", '--quiet-li-qt-rule-translate-from-m': "15.3px", '--quiet-li-qt-rule-translate-from-2-m': "-22.5px" } as CSSProperties}>
          <p className="m-text-8 qt-word">No dogs.</p>
          <p className="m-text">Not as guests, not as staff, not visiting. The house never smells of dog.</p>
        </li>
        <li className="qt-rule m-surface-4" style={{ '--quiet-li-qt-rule-rotate-from': "6deg", '--quiet-li-qt-rule-translate-from': "-26px", '--quiet-li-qt-rule-translate-from-2': "40px", '--quiet-li-qt-rule-backgroundcolor-to': "188", '--quiet-li-qt-rule-backgroundcolor-to-2': "165", '--quiet-li-qt-rule-backgroundcolor-to-3': "157", '--quiet-li-qt-rule-rotate-from-m': "2.7deg", '--quiet-li-qt-rule-translate-from-m': "-11.7px", '--quiet-li-qt-rule-translate-from-2-m': "18px" } as CSSProperties}>
          <p className="m-text-8 qt-word">One cat.</p>
          <p className="m-text">One cat per room. Siblings share only if they share at home.</p>
        </li>
        <li className="qt-rule m-surface-5" style={{ '--quiet-li-qt-rule-rotate-from': "-5deg", '--quiet-li-qt-rule-translate-from': "30px", '--quiet-li-qt-rule-translate-from-2': "-26px", '--quiet-li-qt-rule-backgroundcolor-to': "169", '--quiet-li-qt-rule-backgroundcolor-to-2': "125", '--quiet-li-qt-rule-backgroundcolor-to-3': "156", '--quiet-li-qt-rule-rotate-from-m': "-2.25deg", '--quiet-li-qt-rule-translate-from-m': "13.5px", '--quiet-li-qt-rule-translate-from-2-m': "-11.7px" } as CSSProperties}>
          <p className="m-text-8 qt-word">Own air.</p>
          <p className="m-text">Every room has its own vent, so nothing passes from one room to the next.</p>
        </li>
        <li className="qt-rule m-surface-8" style={{ '--quiet-li-qt-rule-rotate-from': "8deg", '--quiet-li-qt-rule-translate-from': "-36px", '--quiet-li-qt-rule-translate-from-2': "56px", '--quiet-li-qt-rule-backgroundcolor-to': "227", '--quiet-li-qt-rule-backgroundcolor-to-2': "184", '--quiet-li-qt-rule-backgroundcolor-to-3': "103", '--quiet-li-qt-rule-rotate-from-m': "3.6deg", '--quiet-li-qt-rule-translate-from-m': "-16.2px", '--quiet-li-qt-rule-translate-from-2-m': "25.2px" } as CSSProperties}>
          <p className="m-text-8 qt-word">Vet close.</p>
          <p className="m-text">A cat clinic two streets away, on call day and night for every guest.</p>
        </li>
      </ul>
    </section>
  );
}
