import { Link, useNavigate } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { ROUTES } from '../../lib/routes';
import { selectBagCount } from '../../state/selectors';
import { useAppState } from '../../state/AppProvider';
import { BackIcon, BagIcon } from '../icons/Icons';
import './TopBar.css';

interface TopBarProps {
  title: string;
  showBack: boolean;
}

export function TopBar({ title, showBack }: TopBarProps) {
  const navigate = useNavigate();
  const state = useAppState();
  const bagCount = selectBagCount(state);

  const handleBack = () => {
    const historyState = window.history.state as { idx?: number } | null;
    if (historyState && typeof historyState.idx === 'number' && historyState.idx > 0) {
      navigate(-1);
      return;
    }
    navigate(ROUTES.LISTING, { replace: true });
  };

  return (
    <header className="top-bar">
      <div className="top-bar__left">
        {showBack ? (
          <button
            type="button"
            className="top-bar__icon-btn"
            onClick={handleBack}
            aria-label={COPY.app.backAriaLabel}
          >
            <BackIcon />
          </button>
        ) : (
          <span className="top-bar__brand" aria-label={COPY.app.title}>
            {COPY.app.title}
          </span>
        )}
        <span className="top-bar__title">{title}</span>
      </div>

      <div className="top-bar__right">
        <span className="top-bar__badge">{COPY.app.milestoneTag}</span>
        <Link
          to={ROUTES.BAG}
          className="top-bar__icon-btn top-bar__bag-link"
          aria-label={`${COPY.app.bagAriaLabel} (${String(bagCount)})`}
        >
          <BagIcon />
          {bagCount > 0 ? (
            <span className="top-bar__bag-count tabular-nums" aria-hidden="true">
              {bagCount}
            </span>
          ) : null}
        </Link>
      </div>
    </header>
  );
}
