import SectionHeader from '../shared/SectionHeader';

function ListScreen({ title, subtitle, backLabel, onBack, copy, search, onSearch, items, itemIcon, onSelect }) {
  return (
    <section className="screen">
      <SectionHeader title={title} subtitle={subtitle} backLabel={backLabel} onBack={onBack} />
      <label className="search-field search-field--compact">
        <span>🔍</span>
        <input type="search" placeholder={copy.search} value={search} onChange={(event) => onSearch(event.target.value)} />
      </label>
      <div className="simple-list">
        {items.map((item) => (
          <button key={item} type="button" className="simple-row" onClick={() => onSelect(item)}>
            <span className="simple-row__icon">{itemIcon}</span>
            <strong>{item}</strong>
            <span>+</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default ListScreen;
