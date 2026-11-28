import {BsFilterLeft, BsSearch} from 'react-icons/bs'
import './index.css'

const RestaurantsHeader = ({
  sortByOptions,
  selectedSortByValue,
  onChangeSortBy,
  searchInput,
  onChangeSearchInput,
}) => (
  <div className="restaurants-header-container">
    <div className="restaurants-header-top">
      <div>
        <h1 className="popular-restaurants-heading">Popular Restaurants</h1>
        <p className="popular-restaurants-subtitle">
          Select Your favourite restaurant special dish and make your day
          happy...
        </p>
      </div>
      <div className="restaurants-controls-row">
        <div className="search-input-box">
          <BsSearch className="search-icon" />
          <input
            type="search"
            className="restaurants-search-input"
            placeholder="Search Restaurants"
            value={searchInput}
            onChange={e => onChangeSearchInput(e.target.value)}
            aria-label="Search Restaurants"
          />
        </div>

        <div className="sort-by-container">
          <BsFilterLeft className="sort-by-icon" />
          <p className="sort-by-label">Sort by</p>
          <select
            className="sort-by-select"
            value={selectedSortByValue}
            onChange={e => onChangeSortBy(e.target.value)}
            aria-label="Sort by"
          >
            {sortByOptions.map(eachOption => (
              <option key={eachOption.id} value={eachOption.value}>
                {eachOption.displayText}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
    <hr className="restaurants-divider" />
  </div>
)

export default RestaurantsHeader
