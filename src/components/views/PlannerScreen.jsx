import SectionHeader from '../shared/SectionHeader';

function PlannerScreen({
  copy,
  title,
  subtitle,
  backLabel,
  onBack,
  planningOptions,
  plannerDays,
  onPlannerDaysChange,
  createPlanLabel,
  onCreatePlan,
  itineraryLabel,
  itinerary,
}) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="planner-card">
        <h3>{copy.planTitle}</h3>
        <p>{copy.chooseDays}</p>
        <div className="planner-options">
          {planningOptions.map((days) => (
            <label key={days} className={`planner-option ${plannerDays === days ? 'is-active' : ''}`}>
              <input type="radio" name="days" checked={plannerDays === days} onChange={() => onPlannerDaysChange(days)} />
              <span>{days === 4 ? 'Más de 3 días' : `${days} día${days > 1 ? 's' : ''}`}</span>
            </label>
          ))}
        </div>
        <button type="button" className="primary-button" onClick={onCreatePlan}>
          {createPlanLabel}
        </button>
      </div>

      <div className="itinerary-card">
        <h3>{itineraryLabel}</h3>
        {itinerary.map((dayPlan) => (
          <div key={dayPlan.day} className="day-plan">
            <strong>
              {copy.day} {dayPlan.day}
            </strong>
            <ul>
              {dayPlan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PlannerScreen;
