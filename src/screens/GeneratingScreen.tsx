import { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FailureView } from '../components/tryon/FailureView';
import { ProcessingView } from '../components/tryon/ProcessingView';
import { TRYON_ASSETS_BY_ID } from '../data/tryonAssets';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { useSimulatedGeneration } from '../hooks/useSimulatedGeneration';
import { ROUTES } from '../lib/routes';
import {
  cancelGeneration,
  generationFailed,
  generationSucceeded,
  resetTryOn,
  startGeneration,
} from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import { selectActiveProduct } from '../state/selectors';
import './GeneratingScreen.css';

export function GeneratingScreen() {
  const headingRef = useFocusOnMount('generating');
  const state = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const product = selectActiveProduct(state);

  useEffect(() => {
    if (state.tryOn.status !== 'processing' && state.tryOn.status !== 'failed') {
      dispatch(startGeneration());
    }
  }, [dispatch, state.tryOn.status]);

  const handleSuccess = useCallback(() => {
    dispatch(generationSucceeded());
    navigate(ROUTES.TRY_RESULT, { replace: true });
  }, [dispatch, navigate]);

  const handleFailure = useCallback(() => {
    dispatch(generationFailed());
  }, [dispatch]);

  useSimulatedGeneration({
    status: state.tryOn.status,
    attempt: state.tryOn.attempt,
    simulateFailureNextRun: state.demo.simulateFailureNextRun,
    onSuccess: handleSuccess,
    onFailure: handleFailure,
  });

  if (!product) {
    return null;
  }

  const tryOnAsset = product.tryOnAssetId
    ? (TRYON_ASSETS_BY_ID[product.tryOnAssetId] ?? null)
    : null;

  const handleCancel = () => {
    dispatch(cancelGeneration());
    const historyState = window.history.state as { idx?: number } | null;
    if (historyState && typeof historyState.idx === 'number' && historyState.idx > 0) {
      navigate(-1);
      return;
    }
    navigate(ROUTES.TRY_PHOTO, { replace: true });
  };

  const handleRetry = () => {
    dispatch(startGeneration());
  };

  const handleChooseAnother = () => {
    dispatch(resetTryOn());
    navigate(ROUTES.TRY_PHOTO, { replace: true });
  };

  return (
    <section className="generating-screen" aria-label="Simulated generation">
      {state.tryOn.status === 'failed' ? (
        <FailureView
          product={product}
          colourId={state.selectedColourId}
          onRetry={handleRetry}
          onChooseAnother={handleChooseAnother}
        />
      ) : (
        <ProcessingView
          headingRef={headingRef}
          product={product}
          colourId={state.selectedColourId}
          tryOnAsset={tryOnAsset}
          onCancel={handleCancel}
        />
      )}
    </section>
  );
}
