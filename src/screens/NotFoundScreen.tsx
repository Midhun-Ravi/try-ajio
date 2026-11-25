import { Link } from 'react-router-dom';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ROUTES } from '../lib/routes';
import './screenPlaceholder.css';

export function NotFoundScreen() {
  const headingRef = useFocusOnMount('not-found');

  return (
    <section className="screen-placeholder" aria-labelledby="not-found-heading">
      <h1
        id="not-found-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {COPY.screens.notFound.heading}
      </h1>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__note">{COPY.screens.notFound.body}</p>
        <div className="screen-placeholder__actions">
          <Link to={ROUTES.LISTING} className="screen-placeholder__link">
            {COPY.screens.notFound.returnHomeCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
