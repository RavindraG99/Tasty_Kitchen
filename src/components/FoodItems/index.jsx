import {useState, useEffect} from 'react'
import {FaStar, FaRupeeSign} from 'react-icons/fa'
import {BsPlus} from 'react-icons/bs'
import {HiOutlineMinusSm} from 'react-icons/hi'
import './index.css'

const getCartDataFromLocalStorage = () => {
  const stringifiedCartData = localStorage.getItem('cartData')
  if (!stringifiedCartData) {
    return []
  }
  try {
    const parsed = JSON.parse(stringifiedCartData)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const FoodItems = ({foodItemDetails}) => {
  const {id, name, cost, imageUrl, rating} = foodItemDetails
  const [quantity, setQuantity] = useState(0)

  useEffect(() => {
    const cartData = getCartDataFromLocalStorage()
    const existingItem = cartData.find(item => item.id === id)
    setQuantity(existingItem ? existingItem.quantity : 0)
  }, [id])

  const updateCartInLocalStorage = newQuantity => {
    const cartData = getCartDataFromLocalStorage()
    const existingIndex = cartData.findIndex(item => item.id === id)

    let updatedCartData
    if (newQuantity <= 0) {
      updatedCartData = cartData.filter(item => item.id !== id)
    } else if (existingIndex !== -1) {
      updatedCartData = cartData.map(item =>
        item.id === id ? {...item, quantity: newQuantity} : item,
      )
    } else {
      const newCartItem = {
        cost,
        quantity: newQuantity,
        id,
        imageUrl,
        name,
      }
      updatedCartData = [...cartData, newCartItem]
    }

    localStorage.setItem('cartData', JSON.stringify(updatedCartData))
    setQuantity(Math.max(0, newQuantity))
  }

  const onClickAdd = () => {
    updateCartInLocalStorage(1)
  }

  const onClickIncrement = () => {
    updateCartInLocalStorage(quantity + 1)
  }

  const onClickDecrement = () => {
    updateCartInLocalStorage(quantity - 1)
  }

  return (
    <li testid="foodItem" className="food-item-card">
      <img src={imageUrl} alt={name} className="food-item-img" />
      <div className="food-item-info">
        <h3 className="food-item-name">{name}</h3>
        <div className="food-item-cost-row">
          <FaRupeeSign className="food-rupee-icon" />
          <span className="food-item-cost">{cost}.00</span>
        </div>
        <div className="food-item-rating-row">
          <FaStar className="food-star-icon" />
          <span className="food-item-rating">{rating}</span>
        </div>

        {quantity === 0 ? (
          <button
            type="button"
            className="add-food-item-btn"
            onClick={onClickAdd}
          >
            ADD
          </button>
        ) : (
          <div className="food-quantity-controls">
            <button
              type="button"
              className="quantity-control-btn"
              testid="decrement-count"
              onClick={onClickDecrement}
              aria-label="Decrement quantity"
            >
              <HiOutlineMinusSm />
            </button>
            <span testid="active-count" className="active-food-count">
              {quantity}
            </span>
            <button
              type="button"
              className="quantity-control-btn"
              testid="increment-count"
              onClick={onClickIncrement}
              aria-label="Increment quantity"
            >
              <BsPlus />
            </button>
          </div>
        )}
      </div>
    </li>
  )
}

export default FoodItems
