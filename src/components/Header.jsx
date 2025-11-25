import { useTheme } from '../context/ThemeContext';
import { useSelector } from 'react-redux';

function Header({onPageChange}) {
    //const theme = 'light'
    const {theme, toggleTheme} = useTheme();
   const {items} = useSelector((state) => state.cart);

  // Function to handle cart click
  const handleCartClick = () => {
    // TODO: Implement cart navigation
    console.log('Cart button clicked');
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <span className="logo-icon">🛒</span>
          <span>ShopHub</span>
        </a>

        <nav className="nav">
          <a href="/" className="nav-link active">Home</a>
          <a href="/products" className="nav-link">Products</a>
          <a href="/about" className="nav-link">About</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>

        <div className="header-actions">
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button 
            className="cart-button" 
            onClick={() => onPageChange('cart')}
            aria-label="Shopping cart"
          >
            <span className="cart-icon">🛒</span>
            <span>Cart</span>
            {items.length > 0 && <span className="cart-count">{items.length}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
