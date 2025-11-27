const FilterButtons = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="category-buttons">
      <h3>Категории:</h3>
      {categories.map(category => (
        <button 
          key={category.value}
          onClick={() => onCategoryChange(category.value)}
          className={`category-button ${selectedCategory === category.value ? 'active' : ''}`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;