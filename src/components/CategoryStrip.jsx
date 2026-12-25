export default function CategoryStrip({ categories, selected, onSelect }) {
  return (
    <div className="category-strip" aria-label="Product categories">
      {categories.map((category) => (
        <button
          key={category.name}
          className={`category-chip ${selected === category.name ? "selected" : ""}`}
          onClick={() => onSelect(category.name)}
          aria-pressed={selected === category.name}
        >
          <span className="category-emoji" aria-hidden="true">{category.emoji}</span>
          {category.name}
        </button>
      ))}
    </div>
  );
}
