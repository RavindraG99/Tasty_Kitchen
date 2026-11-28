import { Link } from 'react-router-dom'
import './index.css'

const CartEmpty = () => (
  <div className="cart-empty-container">
    <img
      src="/images/empty-cart.svg"
      alt="empty cart"
      className="empty-cart-img"
    />
    <h1 className="empty-cart-heading">No Order Yet!</h1>
    <p className="empty-cart-description">
      Your cart is empty. Add something from the menu.
    </p>
    <Link to="/" className="order-now-btn">
      Order Now
    </Link>
  </div>
)

export default CartEmpty
