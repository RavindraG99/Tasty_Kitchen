import {describe, it, expect, beforeEach, vi} from 'vitest'
import {render, screen, waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {MemoryRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import App from './App'

const mockOffers = {
  offers: [
    {
      id: 1,
      image_url:
        'https://assets.ccbp.in/frontend/react-js/restaurants-app-project/carousel-images-jammu-special.jpg',
    },
  ],
}

const mockRestaurants = {
  restaurants: [
    {
      id: '2200043',
      name: 'Village Traditional Foods',
      cuisine: 'North Indian, Chinese',
      image_url: 'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/restaurants/village.jpg',
      user_rating: {
        rating: 4.1,
        total_reviews: 210,
      },
    },
  ],
  total: 18,
}

const mockRestaurantDetails = {
  id: '2200043',
  name: 'Village Traditional Foods',
  cuisine: 'North Indian, Chinese',
  cost_for_two: 700,
  image_url: 'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/restaurants/village.jpg',
  location: 'Hyderabad',
  rating: 4.1,
  reviews_count: 210,
  food_items: [
    {
      id: 'c3b24b72-3356-4c26-a2cf-8379eb9053cd',
      name: 'Chicken Salad',
      cost: 345,
      food_type: 'NON-VEG',
      image_url:
        'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/food-items-2/chicken-salad.jpg',
      rating: 4.3,
    },
  ],
}

describe('Tasty Kitchens App', () => {
  beforeEach(() => {
    Cookies.remove('jwt_token')
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('redirects unauthenticated users to /login and renders LoginForm', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByLabelText('USERNAME')).toBeInTheDocument()
    expect(screen.getByLabelText('PASSWORD')).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Login'})).toBeInTheDocument()
  })

  it('renders Home with offers, restaurants, default Lowest sort, pagination, and Footer testids', async () => {
    Cookies.set('jwt_token', 'fake-jwt-token')
    vi.spyOn(globalThis, 'fetch').mockImplementation(url => {
      if (url.includes('/offers')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockOffers),
        })
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockRestaurants),
      })
    })

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Village Traditional Foods')).toBeInTheDocument()
    })

    expect(screen.getByTestId('restaurant-item')).toBeInTheDocument()
    expect(screen.getByLabelText('Sort by')).toHaveValue('Lowest')
    expect(screen.getByTestId('pagination-left-button')).toBeInTheDocument()
    expect(screen.getByTestId('pagination-right-button')).toBeInTheDocument()
    expect(screen.getByTestId('active-page-number')).toHaveTextContent('1')

    expect(screen.getByAltText('website-footer-logo')).toBeInTheDocument()
    expect(screen.getByTestId('pintrest-social-icon')).toBeInTheDocument()
    expect(screen.getByTestId('instagram-social-icon')).toBeInTheDocument()
    expect(screen.getByTestId('twitter-social-icon')).toBeInTheDocument()
    expect(screen.getByTestId('facebook-social-icon')).toBeInTheDocument()
  })

  it('adds food items to localStorage cartData and updates quantity & total price in Cart', async () => {
    const user = userEvent.setup()
    Cookies.set('jwt_token', 'fake-jwt-token')
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockRestaurantDetails),
    })

    render(
      <MemoryRouter initialEntries={['/restaurant/2200043']}>
        <App />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Chicken Salad')).toBeInTheDocument()
    })

    expect(screen.getByTestId('foodItem')).toBeInTheDocument()
    await user.click(screen.getByRole('button', {name: 'ADD'}))

    expect(screen.getByTestId('active-count')).toHaveTextContent('1')
    await user.click(screen.getByTestId('increment-count'))
    expect(screen.getByTestId('active-count')).toHaveTextContent('2')

    const storedCart = JSON.parse(localStorage.getItem('cartData'))
    expect(storedCart).toEqual([
      {
        cost: 345,
        quantity: 2,
        id: 'c3b24b72-3356-4c26-a2cf-8379eb9053cd',
        imageUrl:
          'https://assets.ccbp.in/frontend/react-js/tasty-kitchens/food-items-2/chicken-salad.jpg',
        name: 'Chicken Salad',
      },
    ])

    await user.click(screen.getByRole('link', {name: 'Cart'}))

    expect(screen.getByTestId('cartItem')).toBeInTheDocument()
    expect(screen.getByTestId('item-quantity')).toHaveTextContent('2')
    expect(screen.getByTestId('total-price')).toHaveTextContent('690.00')

    await user.click(screen.getByTestId('decrement-quantity'))
    expect(screen.getByTestId('item-quantity')).toHaveTextContent('1')
    expect(screen.getByTestId('total-price')).toHaveTextContent('345.00')
  })

  it('renders empty cart image when cartData is empty and NotFound on invalid route', () => {
    Cookies.set('jwt_token', 'fake-jwt-token')

    const {unmount} = render(
      <MemoryRouter initialEntries={['/cart']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByAltText('empty cart')).toBeInTheDocument()
    unmount()

    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByAltText('not found')).toBeInTheDocument()
  })
})
