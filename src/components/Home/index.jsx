import {useState, useEffect, useCallback} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import {Oval} from 'react-loader-spinner'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Header from '../Header'
import AllRestaurants from '../AllRestaurants'
import Footer from '../Footer'
import SomethingWentWrong from '../SomethingWentWrong'
import './index.css'

const SlickSlider = Slider.default || Slider

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [offersList, setOffersList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getOffersList = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/restaurants-list/offers'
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
        const formattedOffers = data.offers.map(eachOffer => ({
          id: eachOffer.id,
          imageUrl: eachOffer.image_url,
        }))
        setOffersList(formattedOffers)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    getOffersList()
  }, [getOffersList])

  const renderOffersCarousel = () => {
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: false,
    }

    return (
      <div className="offers-carousel-wrapper">
        <SlickSlider {...settings}>
          {offersList.map(eachOffer => (
            <div key={eachOffer.id} className="offer-slide-item">
              <img
                src={eachOffer.imageUrl}
                alt="offer"
                className="offer-banner-img"
              />
            </div>
          ))}
        </SlickSlider>
      </div>
    )
  }

  const renderLoadingView = () => (
    <div className="loader-container" testid="restaurants-offers-loader">
      <Oval color="gold" height={40} width={50} />
    </div>
  )

  const renderOffersSection = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderOffersCarousel()
      case apiStatusConstants.failure:
        return <SomethingWentWrong onRetry={getOffersList} />
      default:
        return null
    }
  }

  return (
    <div className="home-page-container">
      <Header />
      <main className="home-main-content">
        {renderOffersSection()}
        <AllRestaurants />
      </main>
      <Footer />
    </div>
  )
}

export default Home
