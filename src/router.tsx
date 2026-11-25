import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { productRoute, ROUTES } from './lib/routes';
import { BagScreen } from './screens/BagScreen';
import { GeneratingScreen } from './screens/GeneratingScreen';
import { ListingScreen } from './screens/ListingScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';
import { PhotoSelectScreen } from './screens/PhotoSelectScreen';
import { ProductScreen } from './screens/ProductScreen';
import { ResultScreen } from './screens/ResultScreen';
import { selectActiveProduct, selectCanStartTryOn, selectCanViewResult } from './state/selectors';
import { useAppState } from './state/AppProvider';

function RequireSelectedProduct({ children }: { children: ReactNode }) {
  const state = useAppState();
  const product = selectActiveProduct(state);

  if (!product) {
    return <Navigate to={ROUTES.LISTING} replace />;
  }

  return <>{children}</>;
}

function RequireGenerationReady({ children }: { children: ReactNode }) {
  const state = useAppState();
  const product = selectActiveProduct(state);

  if (!product) {
    return <Navigate to={ROUTES.LISTING} replace />;
  }

  if (!selectCanStartTryOn(state)) {
    return <Navigate to={ROUTES.TRY_PHOTO} replace />;
  }

  return <>{children}</>;
}

function RequireResultReady({ children }: { children: ReactNode }) {
  const state = useAppState();
  const product = selectActiveProduct(state);

  if (!product) {
    return <Navigate to={ROUTES.LISTING} replace />;
  }

  if (!selectCanViewResult(state)) {
    return <Navigate to={productRoute(product.id)} replace />;
  }

  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={ROUTES.LISTING} element={<ListingScreen />} />
        <Route path={ROUTES.PRODUCT_PATTERN} element={<ProductScreen />} />
        <Route
          path={ROUTES.TRY_PHOTO}
          element={
            <RequireSelectedProduct>
              <PhotoSelectScreen />
            </RequireSelectedProduct>
          }
        />
        <Route
          path={ROUTES.TRY_GENERATING}
          element={
            <RequireGenerationReady>
              <GeneratingScreen />
            </RequireGenerationReady>
          }
        />
        <Route
          path={ROUTES.TRY_RESULT}
          element={
            <RequireResultReady>
              <ResultScreen />
            </RequireResultReady>
          }
        />
        <Route path={ROUTES.BAG} element={<BagScreen />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Route>
    </Routes>
  );
}
