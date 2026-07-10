import React, { useContext } from "react"
import './ProductDisplay.css'
import star_icon from "../../assets/star_icon.png"
import star_dull_icon from "../../assets/star_dull_icon.png"
import { ShopContext } from "../../Context/ShopContext"

const ProductDisplay = (props) => {
  const { product } = props
  const { addToCart } = useContext(ShopContext)

  return (
    <div className="productdisplay">

      {/* Left - Images */}
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product?.image} alt="thumb1" />
          <img src={product?.image} alt="thumb2" />
          <img src={product?.image} alt="thumb3" />
          <img src={product?.image} alt="thumb4" />
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product?.image} alt={product?.name} />
        </div>
      </div>

      {/* Right - Details */}
      <div className="productdisplay-right">
        <h1>{product?.name}</h1>

        {/* Stars */}
        <div className="productdisplay-right-stars">
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_icon} alt="star" />
          <img src={star_dull_icon} alt="star" />
          <p>(122)</p>
        </div>

        {/* Price */}
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">
            ₹{product?.old_price}
          </div>
          <div className="productdisplay-right-price-new">
            ₹{product?.new_price}
          </div>
        </div>

        <div className="productdisplay-right-description">
          A lightweight, comfortable product perfect for everyday use.
          Available in multiple sizes and colors.
        </div>

        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>

        <button onClick={() => addToCart(product?.id)}>
          ADD TO CART
        </button>

        <p className="productdisplay-right-category">
          <span>Category :</span> {product?.category}
        </p>
        <p className="productdisplay-right-category">
          <span>Tags :</span> Modern, Latest
        </p>
      </div>

    </div>
  )
}

export default ProductDisplay
