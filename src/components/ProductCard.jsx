import React from 'react'
import { useDispatch } from 'react-redux'
import { addItemTocart } from '../store/cartSlice';

const ProductCard = ({product}) => {
    const dispatch = useDispatch();
    const handleAddtoCart = (product,) => {
dispatch(addItemTocart({
    id: product.id,
    title: product.title,
    price: product.price,
    quantity: 1,
    totalPrice: product.price
})); //reducer ko action dispatch;
    }
  return (
   <div key={product.id} className="product-card">
            <div className="product-image">
              {product.thumbnail ? (
                <img src={product.thumbnail} alt={product.title} />
              ) : (
                <span className="product-placeholder">📦</span>
              )}
            </div>

            <div className="product-info">
              <div className="product-category">{product.category}</div>
              <h3 className="product-name">{product.title}</h3>
              <p className="product-description">{product.description}</p>
            </div>

            <div className="product-footer">
              <span className="product-price">${product.price}</span>
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddtoCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
  )
}

export default ProductCard