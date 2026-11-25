import { useNavigate } from 'react-router-dom';
import { COPY } from '../../data/copy';
import { ROUTES } from '../../lib/routes';
import { selectProduct } from '../../state/actions';
import { useAppDispatch, useAppState } from '../../state/AppProvider';
import { TryOnHangerIcon } from '../icons/Icons';
import './TryOnFab.css';

interface TryOnFabProps {
  productId: string;
}

export function TryOnFab({ productId }: TryOnFabProps) {
  const navigate = useNavigate();
  const state = useAppState();
  const dispatch = useAppDispatch();

  const handleClick = () => {
    if (state.selectedProductId !== productId) {
      dispatch(selectProduct(productId));
    }
    navigate(ROUTES.TRY_PHOTO);
  };

  return (
    <button
      type="button"
      className="tryon-fab"
      onClick={handleClick}
      aria-label={COPY.screens.product.tryOnAriaLabel}
    >
      <TryOnHangerIcon className="tryon-fab__icon" />
      <span>{COPY.screens.product.tryOnCta}</span>
    </button>
  );
}
