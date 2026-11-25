import { COPY } from '../../data/copy';
import { CheckCircleIcon, FrameBackdropIcon, SunIcon, UserFrameIcon } from '../icons/Icons';
import './PhotoGuidelines.css';

function GuidelineIcon({ id }: { id: string }) {
  switch (id) {
    case 'light':
      return <SunIcon />;
    case 'pose':
      return <UserFrameIcon />;
    case 'bg':
      return <FrameBackdropIcon />;
    default:
      return <CheckCircleIcon />;
  }
}

export function PhotoGuidelines() {
  return (
    <section className="photo-guidelines" aria-labelledby="guidelines-heading">
      <h2 id="guidelines-heading" className="photo-guidelines__heading">
        {COPY.screens.photoSelect.guidelinesHeading}
      </h2>
      <ul className="photo-guidelines__list">
        {COPY.screens.photoSelect.guidelines.map((item) => (
          <li key={item.id} className="photo-guidelines__item">
            <span className="photo-guidelines__icon">
              <GuidelineIcon id={item.id} />
            </span>
            <span className="photo-guidelines__text">{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
