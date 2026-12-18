import { Link } from "@tanstack/react-router";

/** Static ribbon: no rotation, no animation, same 40px strip as the announcement bar. */
export function SeasonRibbon() {
  return (
    <div className="season-ribbon">
      <p className="season-ribbon__copy">
        <span className="season-ribbon__mark" aria-hidden="true" />
        <span className="season-ribbon__long">
          Order before 2pm for same-day dispatch this festive season
        </span>
        <span className="season-ribbon__short">Order by 2pm for same-day dispatch</span>
        <span className="season-ribbon__note">· working days</span>
      </p>
      <Link to="/contact/" className="season-ribbon__link">
        Get a quote
      </Link>
    </div>
  );
}
