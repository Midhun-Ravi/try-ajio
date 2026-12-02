import { Link, useNavigate } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { ROUTES } from '../../lib/routes';
import { selectBagCount } from '../../state/selectors';
import { useAppState } from '../../state/AppProvider';
import { BackIcon, BagIcon, HeartIcon, SearchIcon } from '../icons/Icons';
import { useToast } from '../ui/Toast';
import './TopBar.css';

interface TopBarProps {
  title: string;
  subtitle?: string;
  showBack: boolean;
  showUtilityIcons: boolean;
}

export function TopBar({ title, subtitle, showBack, showUtilityIcons }: TopBarProps) {
  const navigate = useNavigate();
  const state = useAppState();
  const bagCount = selectBagCount(state);
  const { showToast } = useToast();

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
          <span className="top-bar__mark" aria-hidden="true">
            {COPY.app.title}
          </span>
        )}

        {title ? (
          <div className="top-bar__heading-group">
            <span className="top-bar__title">{title}</span>
            {subtitle ? <span className="top-bar__subtitle">{subtitle}</span> : null}
          </div>
        ) : null}
      </div>

      <div className="top-bar__right">
        {showUtilityIcons ? (
          <>
            <button
              type="button"
              className="top-bar__icon-btn"
              onClick={() => {
                showToast(COPY.demoToasts.controlDemoOnly);
              }}
              aria-label={COPY.app.searchAriaLabel}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="top-bar__icon-btn"
              onClick={() => {
                showToast(COPY.demoToasts.controlDemoOnly);
              }}
              aria-label={COPY.app.wishlistAriaLabel}
            >
              <HeartIcon />
            </button>
          </>
        ) : null}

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
