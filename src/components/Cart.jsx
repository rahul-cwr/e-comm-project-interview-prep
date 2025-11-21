function Cart() {
  // Dummy cart items
  const cartItems = [
    {
      id: 1,
      name: 'Product in Cart 1',
      category: 'Electronics',
      price: 99.99,
      quantity: 2,
      image: null
    },
    {
      id: 2,
      name: 'Product in Cart 2',
      category: 'Fashion',
      price: 149.99,
      quantity: 1,
      image: null
    }
  ];

  // Calculate subtotal
  const calculateSubtotal = () => {
    // TODO: Implement subtotal calculation
    return 0;
  };

  const calculateTax = () => {
    // TODO: Implement tax calculation
    return 0;
  };

  const calculateTotal = () => {
    // TODO: Implement total calculation
    return 0;
  };

  // Function to increase quantity
  const handleIncreaseQuantity = (itemId) => {
    // TODO: Implement increase quantity functionality
    console.log(`Increase quantity for item ${itemId}`);
  };

  // Function to decrease quantity
  const handleDecreaseQuantity = (itemId) => {
    // TODO: Implement decrease quantity functionality
    console.log(`Decrease quantity for item ${itemId}`);
  };

  // Function to remove item from cart
  const handleRemoveItem = (itemId) => {
    // TODO: Implement remove item functionality
    console.log(`Remove item ${itemId} from cart`);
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

  const isEmpty = cartItems.length === 0;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="section-title">Shopping Cart</h1>
        {!isEmpty && (
          <p className="section-subtitle">{cartItems.length} items in your cart</p>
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
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <span className="cart-item-placeholder">📦</span>
                  )}
                </div>

                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleDecreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => handleIncreaseQuantity(item.id)}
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
