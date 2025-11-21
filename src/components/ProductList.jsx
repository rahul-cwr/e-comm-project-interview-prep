import {  useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchProducts } from "../store/productSlice";

function ProductList() {
    const dispatch = useDispatch();
    const { filteredItems, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
dispatch(fetchProducts());
},[dispatch]);


    if(loading){
    return <div>Loading products...</div>;
  } 
    if(error){ 
    return <div>Error loading products: {error}</div>;
    }
  // Dummy product data
  const dummyProducts = [
    {
      id: 1,
      name: 'Product Name 1',
      category: 'Electronics',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      price: 99.99,
      image: null
    },
    {
      id: 2,
      name: 'Product Name 2',
      category: 'Fashion',
      description: 'Sed do eiusmod tempor incididunt ut labore et dolore.',
      price: 149.99,
      image: null
    },
    {
      id: 3,
      name: 'Product Name 3',
      category: 'Home & Garden',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation.',
      price: 79.99,
      image: null
    },
    {
      id: 4,
      name: 'Product Name 4',
      category: 'Electronics',
      description: 'Duis aute irure dolor in reprehenderit in voluptate.',
      price: 199.99,
      image: null
    },
    {
      id: 5,
      name: 'Product Name 5',
      category: 'Sports',
      description: 'Excepteur sint occaecat cupidatat non proident.',
      price: 59.99,
      image: null
    },
    {
      id: 6,
      name: 'Product Name 6',
      category: 'Books',
      description: 'Sunt in culpa qui officia deserunt mollit anim.',
      price: 29.99,
      image: null
    }
  ];

  //Function to add product to cart
  const handleAddToCart = (productId) => {
    // TODO: Implement add to cart functionality
    console.log(`Add product ${productId} to cart`);
  };

  return (
    <section className="product-list-section">
      <div className="section-header">
        <h1 className="section-title">Featured Products</h1>
        <p className="section-subtitle">Discover our amazing collection of products</p>
      </div>

      <div className="products-grid">
        {filteredItems.map((product) => (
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
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
