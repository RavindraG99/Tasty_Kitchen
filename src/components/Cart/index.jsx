import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FaRupeeSign, FaCheckCircle} from 'react-icons/fa'
import {BsPlus} from 'react-icons/bs'
import {HiOutlineMinusSm} from 'react-icons/hi'
import Header from '../Header'
import CartEmpty from '../CartEmpty'
import Footer from '../Footer'
import './index.css'

const readCartData = () => {
  const stored = localStorage.getItem('cartData')
  if (!stored) {
    return []
  }
  try {
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const Cart = () => {
  const [cartList, setCartList] = useState([])
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)

  useEffect(() => {
    setCartList(readCartData())
  }, [])

  const syncCartList = updatedList => {
    if (updatedList.length === 0) {
      localStorage.removeItem('cartData')
    } else {
      localStorage.setItem('cartData', JSON.stringify(updatedList))
    }
    setCartList(updatedList)
  }

  const onIncrementQuantity = id => {
    const updatedList = cartList.map(item =>
      item.id === id ? {...item, quantity: item.quantity + 1} : item,
    )
    syncCartList(updatedList)
  }

  const onDecrementQuantity = id => {
    const updatedList = cartList
      .map(item =>
        item.id === id ? {...item, quantity: item.quantity - 1} : item,
      )
      .filter(item => item.quantity > 0)
    syncCartList(updatedList)
  }

  const onClickPlaceOrder = () => {
    localStorage.removeItem('cartData')
    setCartList([])
    setIsOrderPlaced(true)
  }

  const totalOrderCost = cartList.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0,
  )

  const renderOrderSuccessView = () => (
    <div className="payment-success-container">
      <FaCheckCircle className="payment-success-icon" />
      <h1 className="payment-success-heading">Payment Successful</h1>
      <p className="payment-success-text">
        Thank you for ordering
        <br />
        Your payment is successfully completed.
      </p>
      <Link to="/" className="go-home-btn">
        Go To Home Page
      </Link>
    </div>
  )

  const renderCartItemsView = () => (
    <div className="cart-content-card">
      <div className="cart-table-header">
        <span className="cart-col-item">Item</span>
        <span className="cart-col-quantity">Quantity</span>
        <span className="cart-col-price">Price</span>
      </div>

      <ul className="cart-items-list">
        {cartList.map(eachItem => (
          <li
            key={eachItem.id}
            testid="cartItem"
            className="cart-item-row"
          >
            <div className="cart-item-product">
              <img
                src={eachItem.imageUrl}
                alt={eachItem.name}
                className="cart-item-img"
              />
              <h2 className="cart-item-name">{eachItem.name}</h2>
            </div>

            <div className="cart-item-controls-price">
              <div className="cart-quantity-controls">
                <button
                  type="button"
                  className="cart-qty-btn"
                  testid="decrement-quantity"
                  onClick={() => onDecrementQuantity(eachItem.id)}
                  aria-label="Decrement quantity"
                >
                  <HiOutlineMinusSm />
                </button>
                <span testid="item-quantity" className="cart-qty-value">
                  {eachItem.quantity}
                </span>
                <button
                  type="button"
                  className="cart-qty-btn"
                  testid="increment-quantity"
                  onClick={() => onIncrementQuantity(eachItem.id)}
                  aria-label="Increment quantity"
                >
                  <BsPlus />
                </button>
              </div>

              <p className="cart-item-price">
                <FaRupeeSign className="cart-rupee-icon" />
                <span>{eachItem.cost * eachItem.quantity}.00</span>
              </p>
            </div>
          </li>
        ))}
      </ul>

      <hr className="cart-dashed-divider" />

      <div className="cart-summary-section">
        <div className="cart-total-row">
          <h3 className="cart-total-label">Order Total:</h3>
          <p className="cart-total-amount">
            <FaRupeeSign className="cart-total-rupee" />
            <span testid="total-price">{totalOrderCost}.00</span>
          </p>
        </div>
        <button
          type="button"
          className="place-order-btn"
          onClick={onClickPlaceOrder}
        >
          Place Order
        </button>
      </div>
    </div>
  )

  const renderCartBody = () => {
    if (isOrderPlaced) {
      return renderOrderSuccessView()
    }
    if (cartList.length === 0) {
      return <CartEmpty />
    }
    return renderCartItemsView()
  }

  return (
    <div className="cart-page-container">
      <Header />
      <main className="cart-main-section">{renderCartBody()}</main>
      <Footer />
    </div>
  )
}

export default Cart
