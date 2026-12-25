import { api } from '../platform/api';
import { run } from '../platform/store';

/** Required by the license of OpenStax Algebra and Trigonometry 2e (CC BY 4.0). */
export const OPENSTAX_CREDIT = 'Access for free at openstax.org — Algebra and Trigonometry 2e, OpenStax, CC BY 4.0';

export function Attribution() {
  return (
    <section>
      <h2>Books and credits</h2>
      <p>The Algebra and Trigonometry lessons follow the chapters of a free textbook. {OPENSTAX_CREDIT}.</p>
      <p className="muted">All explanations and problems in this app are its own. For Thomas, Spivak, Stewart and FME, it only names the section and page where you can read more in your own copy.</p>
      <div className="row">
        <button onClick={() => run(() => api.openLink('https://openstax.org/details/books/algebra-and-trigonometry-2e'))}>Open the free textbook</button>
        <button onClick={() => run(() => api.openLink('https://creativecommons.org/licenses/by/4.0/'))}>Read the license</button>
      </div>
    </section>
  );
}
