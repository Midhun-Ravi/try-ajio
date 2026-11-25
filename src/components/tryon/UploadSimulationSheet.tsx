import { useEffect, useId, useRef } from 'react';
import { COPY } from '../../data/copy';
import { CloseIcon } from '../icons/Icons';
import { Button } from '../ui/Button';
import './UploadSimulationSheet.css';

interface UploadSimulationSheetProps {
  open: boolean;
  onClose: () => void;
  onContinueWithSample: () => void;
}

export function UploadSimulationSheet({
  open,
  onClose,
  onContinueWithSample,
}: UploadSimulationSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open) {
      if (!previousFocusRef.current && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    } else {
      if (dialog.open) {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
      if (previousFocusRef.current) {
        previousFocusRef.current.focus({ preventScroll: true });
        previousFocusRef.current = null;
      }
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleNativeClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        onClose();
      }
    };

    dialog.addEventListener('click', handleNativeClick);
    return () => {
      dialog.removeEventListener('click', handleNativeClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="upload-sim-sheet"
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <div className="upload-sim-sheet__panel">
        <div className="upload-sim-sheet__header">
          <h2 id={titleId} className="upload-sim-sheet__title">
            {COPY.screens.photoSelect.uploadSheetTitle}
          </h2>
          <button
            type="button"
            className="upload-sim-sheet__close"
            onClick={onClose}
            aria-label={COPY.disclosure.closeButton}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="upload-sim-sheet__body">
          <p className="upload-sim-sheet__text">{COPY.screens.photoSelect.uploadSheetBody}</p>
          <p className="upload-sim-sheet__note">{COPY.screens.photoSelect.uploadSheetSampleNote}</p>

          <Button variant="primary" fullWidth onClick={onContinueWithSample}>
            {COPY.screens.photoSelect.uploadSheetContinueCta}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
