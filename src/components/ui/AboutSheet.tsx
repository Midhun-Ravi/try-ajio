import { useEffect, useId, useRef, useState } from 'react';
import { COPY } from '../../data/copy';
import { resetDemo, toggleSimulateFailure } from '../../state/actions';
import { useAppDispatch, useAppState } from '../../state/AppProvider';
import { CloseIcon } from '../icons/Icons';
import { Button } from './Button';
import './AboutSheet.css';

interface AboutSheetProps {
  open: boolean;
  onClose: () => void;
}

export function AboutSheet({ open, onClose }: AboutSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const failureHelpId = useId();
  const state = useAppState();
  const dispatch = useAppDispatch();
  const [resetMessage, setResetMessage] = useState('');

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
        setResetMessage('');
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

  const handleResetDemo = () => {
    dispatch(resetDemo());
    setResetMessage(COPY.disclosure.resetDemoDone);
  };

  return (
    <dialog ref={dialogRef} className="about-sheet" aria-labelledby={titleId} onClose={onClose}>
      <div className="about-sheet__panel">
        <div className="about-sheet__header">
          <h2 id={titleId} className="about-sheet__title">
            {COPY.disclosure.aboutTitle}
          </h2>
          <button
            type="button"
            className="about-sheet__close"
            onClick={onClose}
            aria-label={COPY.disclosure.closeButton}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="about-sheet__body">
          <p className="about-sheet__text">{COPY.disclosure.persistentLine}</p>
          <p className="about-sheet__text">{COPY.disclosure.simulatedNotice}</p>
          <p className="about-sheet__text">{COPY.disclosure.demoPriceNote}</p>

          <section className="about-sheet__section">
            <h3 className="about-sheet__subheading">{COPY.disclosure.hypothesisHeading}</h3>
            <p className="about-sheet__text">{COPY.disclosure.hypothesisBody}</p>
          </section>

          <section className="about-sheet__section about-sheet__controls">
            <h3 className="about-sheet__subheading">{COPY.disclosure.demoControlsHeading}</h3>
            <label className="about-sheet__toggle">
              <input
                type="checkbox"
                checked={state.demo.simulateFailureNextRun}
                onChange={() => {
                  dispatch(toggleSimulateFailure());
                }}
                aria-describedby={failureHelpId}
              />
              <span>{COPY.disclosure.simulateFailureToggle}</span>
            </label>
            <p id={failureHelpId} className="about-sheet__help">
              {COPY.disclosure.simulateFailureHelp}
            </p>
            <div className="about-sheet__reset-row">
              <Button variant="secondary" onClick={handleResetDemo}>
                {COPY.disclosure.resetDemoButton}
              </Button>
              <span className="about-sheet__reset-status" role="status" aria-live="polite">
                {resetMessage}
              </span>
            </div>
          </section>
        </div>
      </div>
    </dialog>
  );
}
