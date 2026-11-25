import { Link, useNavigate } from 'react-router-dom';
import { CompareSlider } from '../components/tryon/CompareSlider';
import { ProductContextStrip } from '../components/tryon/ProductContextStrip';
import { Button } from '../components/ui/Button';
import { COPY } from '../data/copy';
import { TRYON_ASSETS_BY_ID } from '../data/tryonAssets';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { productRoute, ROUTES } from '../lib/routes';
import { resetTryOn } from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import { selectActiveProduct } from '../state/selectors';
import './ResultScreen.css';

export function ResultScreen() {
  const headingRef = useFocusOnMount('result');
  const state = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const product = selectActiveProduct(state);
  if (!product) {
    return null;
  }

  const tryOnAsset = product.tryOnAssetId ? TRYON_ASSETS_BY_ID[product.tryOnAssetId] : undefined;

  const handleSelectSize = () => {
    navigate(productRoute(product.id), { state: { focusSize: true } });
  };

  const handleChooseAnother = () => {
    dispatch(resetTryOn());
    navigate(ROUTES.TRY_PHOTO);
  };

  return (
    <section className="result-screen" aria-labelledby="result-heading">
      <h1 id="result-heading" ref={headingRef} tabIndex={-1} className="result-screen__heading">
        {COPY.screens.result.heading}
      </h1>

      <ProductContextStrip product={product} colourId={state.selectedColourId} />

      {tryOnAsset ? <CompareSlider before={tryOnAsset.before} after={tryOnAsset.after} /> : null}

      <p className="result-screen__disclaimer">{COPY.screens.result.fitDisclaimer}</p>

      <div className="result-screen__actions">
        <Button variant="primary" fullWidth onClick={handleSelectSize}>
          {COPY.screens.result.selectSizeCta}
        </Button>

        <Button variant="secondary" fullWidth onClick={handleChooseAnother}>
          {COPY.screens.result.chooseAnotherCta}
        </Button>

        <Link to={productRoute(product.id)} className="result-screen__back-link">
          {COPY.screens.result.backToProductCta}
        </Link>
      </div>
    </section>
  );
}
