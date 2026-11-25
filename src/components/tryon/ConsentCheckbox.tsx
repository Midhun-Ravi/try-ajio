import { useId } from 'react';
import { COPY } from '../../data/copy';
import './ConsentCheckbox.css';

interface ConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ConsentCheckbox({ checked, onChange }: ConsentCheckboxProps) {
  const checkboxId = useId();

  return (
    <div className="consent-checkbox">
      <label htmlFor={checkboxId} className="consent-checkbox__label">
        <input
          id={checkboxId}
          type="checkbox"
          className="consent-checkbox__input"
          checked={checked}
          onChange={(event) => {
            onChange(event.target.checked);
          }}
        />
        <span className="consent-checkbox__text">{COPY.screens.photoSelect.consentLabel}</span>
      </label>
    </div>
  );
}
