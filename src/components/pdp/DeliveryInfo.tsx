import { COPY } from '../../data/copy';
import type { SizeLabel } from '../../types/models';
import { CodIcon, ReturnIcon } from '../icons/Icons';
import './DeliveryInfo.css';

interface DeliveryInfoProps {
  selectedSize: SizeLabel | null;
}

export function DeliveryInfo({ selectedSize }: DeliveryInfoProps) {
  return (
    <section className="pdp-delivery" aria-labelledby="pdp-delivery-heading">
      <h2 id="pdp-delivery-heading" className="pdp-delivery__title">
        {COPY.screens.product.deliveryHeading}
      </h2>

      <div className="pdp-delivery__location-box">
        <p className="pdp-delivery__location-text">{COPY.screens.product.deliveryNotice}</p>
      </div>

      <div className="pdp-delivery__status-box">
        <p className="pdp-delivery__status-text">
          {selectedSize
            ? `Size ${selectedSize} selected · Sample delivery estimate: 3–5 business days (demo only)`
            : COPY.screens.product.deliveryHint}
        </p>
      </div>

      <ul className="pdp-delivery__policies">
        <li className="pdp-delivery__policy-row">
          <ReturnIcon className="pdp-delivery__icon" />
          <span>{COPY.screens.product.returnPolicy}</span>
        </li>
        <li className="pdp-delivery__policy-row">
          <CodIcon className="pdp-delivery__icon" />
          <span>{COPY.screens.product.codPolicy}</span>
        </li>
      </ul>
    </section>
  );
}
