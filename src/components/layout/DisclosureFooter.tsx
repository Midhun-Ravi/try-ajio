import { COPY } from '../../data/copy';
import { InfoIcon } from '../icons/Icons';
import './DisclosureFooter.css';

interface DisclosureFooterProps {
  onOpenAbout: () => void;
}

export function DisclosureFooter({ onOpenAbout }: DisclosureFooterProps) {
  return (
    <footer className="disclosure-footer">
      <p className="disclosure-footer__text">{COPY.disclosure.persistentLine}</p>
      <button type="button" className="disclosure-footer__about-btn" onClick={onOpenAbout}>
        <InfoIcon />
        <span>{COPY.disclosure.aboutButton}</span>
      </button>
    </footer>
  );
}
