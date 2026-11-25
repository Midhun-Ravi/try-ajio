import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ColourPicker } from '../components/pdp/ColourPicker';
import { DeliveryInfo } from '../components/pdp/DeliveryInfo';
import { Gallery } from '../components/pdp/Gallery';
import { OffersStrip } from '../components/pdp/OffersStrip';
import { PriceBlock } from '../components/pdp/PriceBlock';
import { ProductInfo } from '../components/pdp/ProductInfo';
import { RatingsSummary } from '../components/pdp/RatingsSummary';
import { SizeChips } from '../components/pdp/SizeChips';
import { StickyBagBar } from '../components/pdp/StickyBagBar';
import { useToast } from '../components/ui/Toast';
import { COPY } from '../data/copy';
import { getProductById } from '../data/products';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { ROUTES } from '../lib/routes';
import { addToBagAttempt, selectProduct, selectSize } from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import { NotFoundScreen } from './NotFoundScreen';
import './ProductScreen.css';

export function ProductScreen() {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId);
  const state = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const headingRef = useFocusOnMount(`product-${productId ?? ''}`);
  const focusSize = Boolean((location.state as { focusSize?: boolean } | null)?.focusSize);

  useEffect(() => {
    if (product && state.selectedProductId !== product.id) {
      dispatch(selectProduct(product.id));
    }
  }, [dispatch, product, state.selectedProductId]);

  useEffect(() => {
    if (product && focusSize) {
      const sizeSection = document.getElementById('pdp-size-section');
      const sizeHeading = document.getElementById('pdp-size-heading');
      if (sizeSection && typeof sizeSection.scrollIntoView === 'function') {
        sizeSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      sizeHeading?.focus({ preventScroll: true });
    }
  }, [product, focusSize]);

  if (!product) {
    return <NotFoundScreen />;
  }

  const handleAddToBag = () => {
    if (!state.selectedSize) {
      dispatch(addToBagAttempt());
      const sizeSection = document.getElementById('pdp-size-section');
      if (sizeSection && typeof sizeSection.scrollIntoView === 'function') {
        sizeSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast(COPY.screens.product.sizePromptError);
      return;
    }

    dispatch(addToBagAttempt());
    navigate(ROUTES.BAG);
  };

  return (
    <article className="product-screen" aria-labelledby="product-heading">
      <h1 id="product-heading" ref={headingRef} tabIndex={-1} className="sr-only">
        {`${product.brand} ${product.name}`}
      </h1>

      <Gallery productId={product.id} images={product.images} />

      <PriceBlock product={product} />

      <OffersStrip
        offerPriceInr={product.offerPriceInr}
        couponCode={product.couponCode}
        onOfferTap={() => {
          showToast(COPY.demoToasts.controlDemoOnly);
        }}
      />

      <ColourPicker
        colours={product.colours}
        selectedColourId={state.selectedColourId}
        onNonInteractiveColourTap={() => {
          showToast(COPY.demoToasts.colourDemoOnly);
        }}
      />

      <SizeChips
        sizes={product.sizes}
        selectedSize={state.selectedSize}
        sizeError={state.sizeError}
        onSelectSize={(size) => {
          dispatch(selectSize(size));
        }}
        onSizeChartTap={() => {
          showToast(COPY.demoToasts.controlDemoOnly);
        }}
      />

      <DeliveryInfo selectedSize={state.selectedSize} />

      <ProductInfo rows={product.info} />

      <RatingsSummary ratings={product.ratings} />

      <StickyBagBar
        onAddToBag={handleAddToBag}
        onShareTap={() => {
          showToast(COPY.demoToasts.controlDemoOnly);
        }}
        onWishlistTap={() => {
          showToast(COPY.demoToasts.controlDemoOnly);
        }}
      />
    </article>
  );
}
