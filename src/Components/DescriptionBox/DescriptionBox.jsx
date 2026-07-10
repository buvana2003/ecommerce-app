import React, { useState } from "react"
import './DescriptionBox.css'

const DescriptionBox = () => {
  const [active, setActive] = useState("description")

  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div
          className={`descriptionbox-nav-box ${active === "description" ? "active" : ""}`}
          onClick={() => setActive("description")}
        >
          Description
        </div>
        <div
          className={`descriptionbox-nav-box ${active === "reviews" ? "active" : ""}`}
          onClick={() => setActive("reviews")}
        >
          Reviews (122)
        </div>
      </div>

      <div className="descriptionbox-description">
        {active === "description" ? (
          <p>
            A premium quality product crafted for everyday comfort and style.
            Made with high-quality materials, this product offers durability
            and elegance. Perfect for all occasions — casual outings, formal
            events, or just relaxing at home.
          </p>
        ) : (
          <p>No reviews yet. Be the first to review this product!</p>
        )}
      </div>
    </div>
  )
}

export default DescriptionBox