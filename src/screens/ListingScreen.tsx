import { FilterBar } from '../components/catalogue/FilterBar';
import { ListingBottomBar } from '../components/catalogue/ListingBottomBar';
import { ProductCard } from '../components/catalogue/ProductCard';
import { useToast } from '../components/ui/Toast';
import { CATALOGUE_ITEMS } from '../data/catalogue';
import { COPY } from '../data/copy';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { selectProduct } from '../state/actions';
import { useAppDispatch } from '../state/AppProvider';
import './ListingScreen.css';

export function ListingScreen() {
  const headingRef = useFocusOnMount('listing');
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  return (
    <section className="listing-screen" aria-labelledby="listing-heading">
      <h1 id="listing-heading" ref={headingRef} tabIndex={-1} className="sr-only">
        {COPY.screens.listing.heading}
      </h1>

      <FilterBar
        onFilterTap={() => {
          showToast(COPY.demoToasts.filterDemoOnly);
        }}
      />

      <p className="listing-screen__demo-note">{COPY.screens.listing.demoBanner}</p>

      <div className="listing-screen__grid">
        {CATALOGUE_ITEMS.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            onSelectDemoProduct={(productId) => {
              dispatch(selectProduct(productId));
            }}
            onNonInteractiveTap={() => {
              showToast(COPY.demoToasts.nonInteractiveProduct);
            }}
          />
        ))}
      </div>

      <ListingBottomBar
        onControlTap={() => {
          showToast(COPY.demoToasts.filterDemoOnly);
        }}
      />
    </section>
  );
}
