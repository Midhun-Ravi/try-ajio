import { COPY } from '../../data/copy';
import type { OpinionMetricRow, RatingsSummary as RatingsSummaryData } from '../../types/models';
import { StarIcon } from '../icons/Icons';
import './RatingsSummary.css';

interface RatingsSummaryProps {
  ratings: RatingsSummaryData;
}

function OpinionBarGroup({ title, rows }: { title: string; rows: readonly OpinionMetricRow[] }) {
  return (
    <div className="pdp-ratings__opinion-group">
      <p className="pdp-ratings__opinion-subtitle">{title}</p>
      <ul className="pdp-ratings__bars">
        {rows.map((row) => (
          <li key={row.label} className="pdp-ratings__opinion-row">
            <div className="pdp-ratings__bar-track" aria-hidden="true">
              <div className="pdp-ratings__bar-fill" style={{ width: `${String(row.percent)}%` }} />
            </div>
            <span
              className={`pdp-ratings__opinion-label tabular-nums ${
                row.highlight ? 'pdp-ratings__opinion-label--bold' : ''
              }`}
            >
              {`${row.label} (${String(row.percent)}%)`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RatingsSummary({ ratings }: RatingsSummaryProps) {
  const filledStars = Math.round(ratings.average);

  return (
    <section className="pdp-ratings" aria-labelledby="pdp-ratings-heading">
      <div className="pdp-ratings__header">
        <h2 id="pdp-ratings-heading" className="pdp-ratings__title">
          {COPY.screens.product.ratingsHeading}
        </h2>
        <span className="pdp-ratings__demo-tag">{COPY.screens.product.ratingsDemoBadge}</span>
      </div>

      <div className="pdp-ratings__overview">
        <div className="pdp-ratings__score-col">
          <div className="pdp-ratings__stars" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                filled={star <= filledStars}
                className={
                  star <= filledStars ? 'pdp-ratings__star--filled' : 'pdp-ratings__star--empty'
                }
              />
            ))}
          </div>
          <p className="pdp-ratings__count tabular-nums">{`${String(ratings.count)} Ratings`}</p>
        </div>

        {ratings.distribution ? (
          <ul className="pdp-ratings__dist-list">
            {ratings.distribution.map((row) => (
              <li key={row.stars} className="pdp-ratings__dist-row">
                <span className="pdp-ratings__dist-star tabular-nums">{`${String(row.stars)} ★`}</span>
                <div className="pdp-ratings__bar-track" aria-hidden="true">
                  <div
                    className="pdp-ratings__bar-fill"
                    style={{ width: `${String(row.percent)}%` }}
                  />
                </div>
                <span className="pdp-ratings__dist-pct tabular-nums">{`${String(row.percent)}%`}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {ratings.sizeAndFitOpinion || ratings.qualityOpinion ? (
        <div className="pdp-ratings__opinion">
          <h3 className="pdp-ratings__opinion-title">
            {COPY.screens.product.customerOpinionHeading}
          </h3>
          {ratings.sizeAndFitOpinion ? (
            <OpinionBarGroup
              title={COPY.screens.product.sizeAndFitLabel}
              rows={ratings.sizeAndFitOpinion}
            />
          ) : null}
          {ratings.qualityOpinion ? (
            <OpinionBarGroup
              title={COPY.screens.product.qualityLabel}
              rows={ratings.qualityOpinion}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
