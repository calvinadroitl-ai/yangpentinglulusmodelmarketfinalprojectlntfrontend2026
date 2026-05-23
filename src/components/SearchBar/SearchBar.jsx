import "./SearchBar.css";

function SearchBar({
  search,
  setSearch,
  activeCategory,
  setActiveCategory
}) {

  const categories = [
    "All",
    "Runway",
    "Editorial",
    "Luxury",
    "Streetwear",
    "Beauty"
  ];

  return (

    <div className="search-wrapper">

      <input
        type="text"
        placeholder="Search models..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="search-input"
      />

      <div className="category-list">

        {categories.map((category) => (

          <button
            key={category}
            className={
              activeCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() =>
              setActiveCategory(category)
            }
          >
            {category}
          </button>

        ))}

      </div>

    </div>

  );

}

export default SearchBar;