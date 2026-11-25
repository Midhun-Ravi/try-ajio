import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ConsentCheckbox } from '../components/tryon/ConsentCheckbox';
import { PhotoGuidelines } from '../components/tryon/PhotoGuidelines';
import { PhotoOptionCard } from '../components/tryon/PhotoOptionCard';
import { ProductContextStrip } from '../components/tryon/ProductContextStrip';
import { UploadSimulationSheet } from '../components/tryon/UploadSimulationSheet';
import { Button } from '../components/ui/Button';
import { COPY } from '../data/copy';
import { TRYON_ASSETS_BY_ID } from '../data/tryonAssets';
import { useFocusOnMount } from '../hooks/useFocusOnMount';
import { productRoute, ROUTES } from '../lib/routes';
import { choosePhoto, setConsent } from '../state/actions';
import { useAppDispatch, useAppState } from '../state/AppProvider';
import { selectActiveProduct, selectCanStartTryOn } from '../state/selectors';
import './PhotoSelectScreen.css';

export function PhotoSelectScreen() {
  const headingRef = useFocusOnMount('photo-select');
  const state = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [uploadSheetOpen, setUploadSheetOpen] = useState(false);
  const disabledReasonId = useId();

  const product = selectActiveProduct(state);
  if (!product) {
    return null;
  }

  const tryOnAsset = product.tryOnAssetId ? TRYON_ASSETS_BY_ID[product.tryOnAssetId] : undefined;
  const canContinue = selectCanStartTryOn(state);

  const handleContinue = () => {
    if (!canContinue) {
      return;
    }
    navigate(ROUTES.TRY_GENERATING);
  };

  return (
    <section className="photo-select-screen" aria-labelledby="photo-select-heading">
      <div className="photo-select-screen__intro">
        <h1
          id="photo-select-heading"
          ref={headingRef}
          tabIndex={-1}
          className="photo-select-screen__heading"
        >
          {COPY.screens.photoSelect.heading}
        </h1>
        <p className="photo-select-screen__purpose">{COPY.screens.photoSelect.purposeBody}</p>
      </div>

      <ProductContextStrip product={product} colourId={state.selectedColourId} />

      <div
        className="photo-select-screen__options"
        role="radiogroup"
        aria-label={COPY.screens.photoSelect.optionsHeading}
      >
        <h2 className="photo-select-screen__subheading">
          {COPY.screens.photoSelect.optionsHeading}
        </h2>

        <PhotoOptionCard
          title={COPY.screens.photoSelect.sampleOptionTitle}
          subtitle={COPY.screens.photoSelect.sampleOptionSubtitle}
          selectedNote={COPY.screens.photoSelect.sampleOptionSelectedNote}
          selected={state.tryOn.photoSource === 'sample'}
          thumbnail={tryOnAsset?.thumb}
          onSelect={() => {
            dispatch(choosePhoto('sample'));
          }}
        />

        <PhotoOptionCard
          title={COPY.screens.photoSelect.uploadOptionTitle}
          subtitle={COPY.screens.photoSelect.uploadOptionSubtitle}
          selectedNote={COPY.screens.photoSelect.uploadOptionSelectedNote}
          selected={state.tryOn.photoSource === 'upload-simulated'}
          thumbnail={state.tryOn.photoSource === 'upload-simulated' ? tryOnAsset?.thumb : undefined}
          onSelect={() => {
            setUploadSheetOpen(true);
          }}
        />
      </div>

      <PhotoGuidelines />

      <p className="photo-select-screen__notice">{COPY.screens.photoSelect.simulatedBanner}</p>

      <ConsentCheckbox
        checked={state.tryOn.consentAcknowledged}
        onChange={(checked) => {
          dispatch(setConsent(checked));
        }}
      />

      <div className="photo-select-screen__actions">
        <Button
          variant="primary"
          fullWidth
          disabled={!canContinue}
          aria-describedby={!canContinue ? disabledReasonId : undefined}
          onClick={handleContinue}
        >
          {COPY.screens.photoSelect.continueCta}
        </Button>

        {!canContinue ? (
          <p id={disabledReasonId} className="photo-select-screen__disabled-reason">
            {COPY.screens.photoSelect.disabledReason}
          </p>
        ) : null}

        <Link to={productRoute(product.id)} className="photo-select-screen__back-link">
          {COPY.screens.photoSelect.backToProductCta}
        </Link>
      </div>

      <UploadSimulationSheet
        open={uploadSheetOpen}
        onClose={() => {
          setUploadSheetOpen(false);
        }}
        onContinueWithSample={() => {
          dispatch(choosePhoto('upload-simulated'));
          setUploadSheetOpen(false);
        }}
      />
    </section>
  );
}
