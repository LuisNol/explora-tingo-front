import SectionHeader from '../shared/SectionHeader';

function GuideScreen({ copy, title, subtitle, backLabel, onBack, guidePlace, onOpenDetail, onOpenMap }) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <div className="guide-card">
        <div className="guide-card__speaker">
          <span>🎧</span>
          <div>
            <h3>{guidePlace.name}</h3>
            <p>{copy.virtualGuideLabel}</p>
          </div>
        </div>
        <p>{guidePlace.guide}</p>
        <div className="guide-mini-map">
          <span>📍</span>
          <span>{guidePlace.route}</span>
        </div>
        <div className="action-row">
          <button type="button" className="primary-button" onClick={onOpenDetail}>
            {copy.detail}
          </button>
          <button type="button" className="secondary-button" onClick={onOpenMap}>
            {copy.viewMap}
          </button>
        </div>
      </div>
    </section>
  );
}

export default GuideScreen;
