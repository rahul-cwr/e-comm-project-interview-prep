import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../store/cartSlice";

function Cart() {
  // Dummy cart items
  const {items} = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  

  // Calculate subtotal
  const calculateSubtotal = () => {
    return items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    // TODO: Implement subtotal calculation
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.1; // Example: 10% tax
    // TODO: Implement tax calculation
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
    // TODO: Implement total calculation
  };

  // Function to increase quantity
  const handleIncreaseQuantity = (item) => {
    dispatch(updateQuantity({
      productId: item.id,
      quanity: item.quantity + 1
    }));
    // TODO: Implement increase quantity functionality
  };

  // Function to decrease quantity
  const handleDecreaseQuantity = (item) => {
   dispatch(updateQuantity({
      productId: item.id,
      quanity: item.quantity - 1
    }));
  };

  // Function to remove item from cart
  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
    // TODO: Implement remove item functionality
  };

  // Function to proceed to checkout
  const handleCheckout = () => {
    // TODO: Implement checkout functionality
    console.log('Proceed to checkout');
  };

  // Function to continue shopping
  const handleContinueShopping = () => {
    // TODO: Implement continue shopping navigation
    console.log('Continue shopping');
  };

  const isEmpty = items.length === 0;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="section-title">Shopping Cart</h1>
        {!isEmpty && (
          <p className="section-subtitle">{items.length} items in your cart</p>
        )}
      </div>

      {isEmpty ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
          <button className="checkout-btn" onClick={handleContinueShopping}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  {item.thumbnail ? (
                    <img src={item.thumbnail} alt={item.title} />
                  ) : (
                    <span className="cart-item-placeholder">📦</span>
                  )}
                </div>

                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.title}</h3>
                  {/* <p className="cart-item-category">{item.category}</p> */}
                  
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleDecreaseQuantity(item)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => handleIncreaseQuantity(item)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <span className="cart-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button 
                  className="remove-btn"
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remove item"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>${calculateTax().toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            
            <div className="summary-row total">
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>

            <button 
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

            <button 
              className="continue-shopping-btn"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
