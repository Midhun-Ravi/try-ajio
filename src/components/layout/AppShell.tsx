import { useEffect, useLayoutEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { ROUTES } from '../../lib/routes';
import { closeSizeSheet } from '../../state/actions';
import { useAppDispatch, useAppState } from '../../state/AppProvider';
import { selectActiveProduct } from '../../state/selectors';
import { SizeSheet } from '../size/SizeSheet';
import { AboutSheet } from '../ui/AboutSheet';
import { ToastProvider } from '../ui/Toast';
import { DisclosureFooter } from './DisclosureFooter';
import { TopBar } from './TopBar';
import './AppShell.css';

interface RouteMeta {
  title: string;
  subtitle?: string;
  announceTitle: string;
  showBack: boolean;
  showUtilityIcons: boolean;
}

function getRouteMeta(pathname: string): RouteMeta {
  if (pathname === ROUTES.LISTING) {
    return {
      title: COPY.screens.listing.topBarTitle,
      subtitle: COPY.screens.listing.topBarSubtitle,
      announceTitle: COPY.screens.listing.topBarTitle,
      showBack: false,
      showUtilityIcons: true,
    };
  }
  if (pathname.startsWith('/product/')) {
    return {
      title: '',
      announceTitle: COPY.screens.product.topBarTitle,
      showBack: true,
      showUtilityIcons: true,
    };
  }
  if (pathname === ROUTES.TRY_PHOTO) {
    return {
      title: COPY.screens.photoSelect.topBarTitle,
      announceTitle: COPY.screens.photoSelect.topBarTitle,
      showBack: true,
      showUtilityIcons: false,
    };
  }
  if (pathname === ROUTES.TRY_GENERATING) {
    return {
      title: COPY.screens.generating.topBarTitle,
      announceTitle: COPY.screens.generating.topBarTitle,
      showBack: true,
      showUtilityIcons: false,
    };
  }
  if (pathname === ROUTES.TRY_RESULT) {
    return {
      title: COPY.screens.result.topBarTitle,
      announceTitle: COPY.screens.result.topBarTitle,
      showBack: true,
      showUtilityIcons: false,
    };
  }
  if (pathname === ROUTES.BAG) {
    return {
      title: COPY.screens.bag.topBarTitle,
      announceTitle: COPY.screens.bag.topBarTitle,
      showBack: true,
      showUtilityIcons: false,
    };
  }
  return {
    title: COPY.screens.notFound.topBarTitle,
    announceTitle: COPY.screens.notFound.topBarTitle,
    showBack: true,
    showUtilityIcons: false,
  };
}

export function AppShell() {
  const location = useLocation();
  const state = useAppState();
  const dispatch = useAppDispatch();
  const [aboutOpen, setAboutOpen] = useState(false);

  const meta = getRouteMeta(location.pathname);
  const activeProduct = selectActiveProduct(state);

  useLayoutEffect(() => {
    if (typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
  }, [location.pathname]);

  useEffect(() => {
    dispatch(closeSizeSheet());
  }, [dispatch, location.pathname]);

  return (
    <ToastProvider>
      <div className="app-viewport">
        <div className="app-shell">
          <a href="#main-content" className="app-shell__skip-link">
            {COPY.app.skipToContent}
          </a>

          <div className="sr-only" role="status" aria-live="polite">
            {`${COPY.routes.announcedPrefix} ${meta.announceTitle}`}
          </div>

          <TopBar
            title={meta.title}
            subtitle={meta.subtitle}
            showBack={meta.showBack}
            showUtilityIcons={meta.showUtilityIcons}
          />

          <main id="main-content" className="app-shell__main">
            <Outlet />
          </main>

          <DisclosureFooter
            onOpenAbout={() => {
              setAboutOpen(true);
            }}
          />

          <AboutSheet
            open={aboutOpen}
            onClose={() => {
              setAboutOpen(false);
            }}
          />

          {activeProduct ? <SizeSheet open={state.sizeSheetOpen} product={activeProduct} /> : null}
        </div>
      </div>
    </ToastProvider>
  );
}
