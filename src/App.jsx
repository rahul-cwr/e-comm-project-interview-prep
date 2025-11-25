import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { useTheme } from './context/ThemeContext'

function App() {
  const [currentPage, setCurrentPage] = useState('home') // 'home' or 'cart'

  // Function to switch between pages
  const handlePageChange = (page) => {
    // TODO: Implement page navigation
    setCurrentPage(page)
    console.log(`Navigate to ${page}`)
  }
const {theme} = useTheme();
  return (
   
    <div data-theme={theme}>
      <Header  onPageChange={(page) => setCurrentPage(page)} />
      
      <main className="container">
        {currentPage === 'home' ? (
          <ProductList />
        ) : (
          <Cart />
        )}
      </main>

      {/* Navigation helper for demo */}
      <div style={{ 
        position: 'fixed', 
        bottom: '20px', 
        right: '20px', 
        display: 'flex', 
        gap: '10px',
        zIndex: 1000 
      }}>
        <button 
          onClick={() => handlePageChange('home')}
          style={{
            padding: '10px 20px',
            backgroundColor: currentPage === 'home' ? '#2563eb' : '#666',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Products
        </button>
        <button 
          onClick={() => handlePageChange('cart')}
          style={{
            padding: '10px 20px',
            backgroundColor: currentPage === 'cart' ? '#2563eb' : '#666',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Cart
        </button>
      </div>
    </div>
   
  )
}

export default App
