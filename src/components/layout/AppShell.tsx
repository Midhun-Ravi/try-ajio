import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { ROUTES } from '../../lib/routes';
import { AboutSheet } from '../ui/AboutSheet';
import { DisclosureFooter } from './DisclosureFooter';
import { TopBar } from './TopBar';
import './AppShell.css';

function getRouteMeta(pathname: string): { title: string; showBack: boolean } {
  if (pathname === ROUTES.LISTING) {
    return { title: COPY.screens.listing.topBarTitle, showBack: false };
  }
  if (pathname.startsWith('/product/')) {
    return { title: COPY.screens.product.topBarTitle, showBack: true };
  }
  if (pathname === ROUTES.TRY_PHOTO) {
    return { title: COPY.screens.photoSelect.topBarTitle, showBack: true };
  }
  if (pathname === ROUTES.TRY_GENERATING) {
    return { title: COPY.screens.generating.topBarTitle, showBack: true };
  }
  if (pathname === ROUTES.TRY_RESULT) {
    return { title: COPY.screens.result.topBarTitle, showBack: true };
  }
  if (pathname === ROUTES.BAG) {
    return { title: COPY.screens.bag.topBarTitle, showBack: true };
  }
  return { title: COPY.screens.notFound.topBarTitle, showBack: true };
}

export function AppShell() {
  const { pathname } = useLocation();
  const [aboutOpen, setAboutOpen] = useState(false);
  const { title, showBack } = getRouteMeta(pathname);

  useEffect(() => {
    if (typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return (
    <div className="app-viewport">
      <div className="app-shell">
        <a href="#main-content" className="app-shell__skip-link">
          {COPY.app.skipToContent}
        </a>

        <div className="sr-only" role="status" aria-live="polite">
          {`${COPY.routes.announcedPrefix} ${title}`}
        </div>

        <TopBar title={title} showBack={showBack} />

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
      </div>
    </div>
  );
}
