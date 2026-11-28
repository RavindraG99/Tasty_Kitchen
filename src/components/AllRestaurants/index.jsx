import {useState, useEffect, useCallback} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {Oval} from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {IoIosArrowBack, IoIosArrowForward} from 'react-icons/io'
import {sortByOptions} from '../../App'
import RestaurantsHeader from '../RestaurantsHeader'
import SomethingWentWrong from '../SomethingWentWrong'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const LIMIT = 9

const AllRestaurants = () => {
  const [restaurantsList, setRestaurantsList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activePage, setActivePage] = useState(1)
  const [selectedSortByValue, setSelectedSortByValue] = useState('Lowest')
  const [searchInput, setSearchInput] = useState('')
  const [totalPages, setTotalPages] = useState(4)

  const getRestaurantsList = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const offset = (activePage - 1) * LIMIT
    const apiUrl = `https://apis.ccbp.in/restaurants-list?search=${encodeURIComponent(
      searchInput,
    )}&offset=${offset}&limit=${LIMIT}&sort_by_rating=${selectedSortByValue}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const formattedRestaurants = data.restaurants.map(item => ({
          id: item.id,
          name: item.name,
          cuisine: item.cuisine,
          imageUrl: item.image_url,
          rating: item.user_rating?.rating ?? item.rating,
          totalReviews: item.user_rating?.total_reviews ?? 0,
        }))
        const total = data.total ?? formattedRestaurants.length
        setTotalPages(Math.max(1, Math.ceil(total / LIMIT)))
        setRestaurantsList(formattedRestaurants)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [activePage, selectedSortByValue, searchInput])

  useEffect(() => {
    getRestaurantsList()
  }, [getRestaurantsList])

  const onChangeSortBy = newSortValue => {
    setSelectedSortByValue(newSortValue)
    setActivePage(1)
  }

  const onChangeSearchInput = newSearch => {
    setSearchInput(newSearch)
    setActivePage(1)
  }

  const onClickLeftArrow = () => {
    if (activePage > 1) {
      setActivePage(prev => prev - 1)
    }
  }

  const onClickRightArrow = () => {
    if (activePage < totalPages) {
      setActivePage(prev => prev + 1)
    }
  }

  const renderLoadingView = () => (
    <div className="loader-container" testid="restaurants-list-loader">
      <Oval color="gold" height={40} width={50} />
    </div>
  )

  const renderRestaurantsGrid = () => {
    if (restaurantsList.length === 0) {
      return (
        <div className="no-restaurants-view">
          <h2 className="no-restaurants-title">No Restaurants Found</h2>
          <p className="no-restaurants-subtitle">
            We couldn&apos;t find any restaurants matching &ldquo;{searchInput}
            &rdquo;.
          </p>
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onChangeSearchInput('')}
          >
            Clear Search
          </button>
        </div>
      )
    }

    return (
      <>
        <ul className="restaurants-grid-list">
          {restaurantsList.map(restaurant => (
            <li
              key={restaurant.id}
              testid="restaurant-item"
              className="restaurant-item"
            >
              <Link
                to={`/restaurant/${restaurant.id}`}
                className="restaurant-card-link"
              >
                <img
                  src={restaurant.imageUrl}
                  alt="restaurant"
                  className="restaurant-thumb-img"
                />
                <div className="restaurant-card-info">
                  <h2 className="restaurant-card-name">{restaurant.name}</h2>
                  <p className="restaurant-card-cuisine">
                    {restaurant.cuisine}
                  </p>
                  <div className="restaurant-card-rating-row">
                    <FaStar className="restaurant-star-icon" />
                    <span className="restaurant-rating-value">
                      {restaurant.rating}
                    </span>
                    <span className="restaurant-reviews-count">
                      ({restaurant.totalReviews} ratings)
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="pagination-container">
          <button
            type="button"
            className="pagination-arrow-btn"
            testid="pagination-left-button"
            onClick={onClickLeftArrow}
            disabled={activePage === 1}
            aria-label="Previous page"
          >
            <IoIosArrowBack size={16} />
          </button>
          <p className="pagination-page-text">
            <span testid="active-page-number">{activePage}</span> of{' '}
            {totalPages}
          </p>
          <button
            type="button"
            className="pagination-arrow-btn"
            testid="pagination-right-button"
            onClick={onClickRightArrow}
            disabled={activePage === totalPages}
            aria-label="Next page"
          >
            <IoIosArrowForward size={16} />
          </button>
        </div>
      </>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderRestaurantsGrid()
      case apiStatusConstants.failure:
        return <SomethingWentWrong onRetry={getRestaurantsList} />
      default:
        return null
    }
  }

  return (
    <section className="all-restaurants-section">
      <RestaurantsHeader
        sortByOptions={sortByOptions}
        selectedSortByValue={selectedSortByValue}
        onChangeSortBy={onChangeSortBy}
        searchInput={searchInput}
        onChangeSearchInput={onChangeSearchInput}
      />
      {renderContent()}
    </section>
  )
}

export default AllRestaurants
