import { Link } from 'react-router-dom';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ROUTES } from '../lib/routes';
import { useAppState } from '../state/AppProvider';
import './screenPlaceholder.css';

export function GeneratingScreen() {
  const headingRef = useFocusOnMount('generating');
  const state = useAppState();
  const isFailed = state.tryOn.status === 'failed';

  return (
    <section className="screen-placeholder" aria-labelledby="generating-heading">
      <h1
        id="generating-heading"
        ref={headingRef}
        tabIndex={-1}
        className="screen-placeholder__heading"
      >
        {isFailed ? COPY.screens.generating.failureHeading : COPY.screens.generating.heading}
      </h1>

      <p className="screen-placeholder__notice">{COPY.screens.generating.subline}</p>

      <div className="screen-placeholder__card">
        <p className="screen-placeholder__note">{COPY.screens.generating.placeholderNote}</p>
        <div className="screen-placeholder__actions">
          <Link
            to={ROUTES.TRY_PHOTO}
            className="screen-placeholder__link screen-placeholder__link--secondary"
          >
            {COPY.screens.generating.cancelCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
