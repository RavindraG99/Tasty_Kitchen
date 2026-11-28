import {useState, useEffect, useCallback} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {Oval} from 'react-loader-spinner'
import {FaStar, FaRupeeSign} from 'react-icons/fa'
import Header from '../Header'
import FoodItems from '../FoodItems'
import Footer from '../Footer'
import SomethingWentWrong from '../SomethingWentWrong'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const RestaurantDetails = () => {
  const {id} = useParams()
  const [restaurantData, setRestaurantData] = useState(null)
  const [foodItemsList, setFoodItemsList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getRestaurantDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/restaurants-list/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        setRestaurantData({
          id: data.id,
          name: data.name,
          cuisine: data.cuisine,
          costForTwo: data.cost_for_two,
          imageUrl: data.image_url,
          location: data.location,
          rating: data.rating,
          reviewsCount: data.reviews_count,
        })
        const formattedFoodItems = (data.food_items || []).map(item => ({
          id: item.id,
          name: item.name,
          cost: item.cost,
          foodType: item.food_type,
          imageUrl: item.image_url,
          rating: item.rating,
        }))
        setFoodItemsList(formattedFoodItems)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    getRestaurantDetails()
  }, [getRestaurantDetails])

  const renderLoadingView = () => (
    <div className="loader-container" testid="restaurant-details-loader">
      <Oval color="gold" height={40} width={50} />
    </div>
  )

  const renderRestaurantDetailsView = () => {
    if (!restaurantData) {
      return null
    }

    return (
      <>
        <section className="restaurant-banner-section">
          <div className="restaurant-banner-inner">
            <img
              src={restaurantData.imageUrl}
              alt="restaurant"
              className="restaurant-banner-img"
            />
            <div className="restaurant-banner-details">
              <h1 className="restaurant-banner-name">{restaurantData.name}</h1>
              <p className="restaurant-banner-cuisine">
                {restaurantData.cuisine}
              </p>
              <p className="restaurant-banner-location">
                {restaurantData.location}
              </p>

              <div className="restaurant-stats-row">
                <div className="restaurant-stat-block">
                  <div className="stat-primary-row">
                    <FaStar className="banner-star-icon" />
                    <span className="stat-primary-value">
                      {restaurantData.rating}
                    </span>
                  </div>
                  <p className="stat-secondary-label">
                    {restaurantData.reviewsCount}+ Ratings
                  </p>
                </div>

                <div className="restaurant-stat-divider" />

                <div className="restaurant-stat-block">
                  <div className="stat-primary-row">
                    <FaRupeeSign className="banner-rupee-icon" />
                    <span className="stat-primary-value">
                      {restaurantData.costForTwo}
                    </span>
                  </div>
                  <p className="stat-secondary-label">Cost for two</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="food-items-section">
          <ul className="food-items-grid">
            {foodItemsList.map(eachFoodItem => (
              <FoodItems
                key={eachFoodItem.id}
                foodItemDetails={eachFoodItem}
              />
            ))}
          </ul>
        </section>
      </>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderRestaurantDetailsView()
      case apiStatusConstants.failure:
        return <SomethingWentWrong onRetry={getRestaurantDetails} />
      default:
        return null
    }
  }

  return (
    <div className="restaurant-details-page">
      <Header />
      <main className="restaurant-details-main">{renderContent()}</main>
      <Footer />
    </div>
  )
}

export default RestaurantDetails
