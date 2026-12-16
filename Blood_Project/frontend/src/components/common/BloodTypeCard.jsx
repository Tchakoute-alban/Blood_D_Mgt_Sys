function BloodTypeCard({ bloodGroup, quantity, target }) {
  const percentage = target > 0
    ? Math.min(Math.max((quantity / target) * 100, 0), 100)
    : 0;
  const stockLevel = percentage >= 50 ? "high" : "low";

  return (
    <article className="blood-card">
      <h3>{bloodGroup}</h3>
      <p className={`${stockLevel}-text`}>
        {quantity} units available
      </p>
      <div
        className="progress-background"
        role="progressbar"
        aria-label={`${bloodGroup} blood stock`}
        aria-valuemin="0"
        aria-valuemax={target}
        aria-valuenow={quantity}
      >
        <div
          className={`progress-fill ${stockLevel}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p>Target: {target} units</p>
    </article>
  );
}

export default BloodTypeCard;