import { useEffect, useState } from 'react'
import Categories from './components/categories.jsx'
import ProductList from './ProductList.jsx'
import login from './Login.jsx'

function App() {
   const [token, setToken] = useState(null)
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const fetchProducts = async () => {

    try {
      setLoading(true)
      setError(null)

      const res = await fetch('https://fakestoreapi.com/products')
      const data = await res.json()

      setProducts(data)
    } catch {
      setError('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  
  const fetchProductsByCategory = async (category) => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetch(
        `https://fakestoreapi.com/products/category/${category}`
      )
      const data = await res.json()

      setProducts(data)
    } catch {
      setError('Failed to load category')
    } finally {
      setLoading(false)
    }
  }

 
  const fetchProductDetails = async (id) => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetch(
        `https://fakestoreapi.com/products/${id}`
      )
      const data = await res.json()

      setSelectedProduct(data)
    } catch {
      setError('Failed to load product details')
    } finally {
      setLoading(false)
    }
  }

  
  useEffect(() => {
    if (token) {
      fetchProducts()
    }
  }, [token])

  return (
    <div style={{ padding: 20 }}>
      <h1>My Simple Store</h1>

      
      {!token && <Login setToken={setToken} />}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      
      {loading && <p>Loading...</p>}

      
      {token && !selectedProduct && (
        <>
          
          <Categories onSelectCategory={fetchProductsByCategory} />

          
          <ProductList
            products={products}
            onSelectProduct={fetchProductDetails}
          />
        </>
      )}

      
      {selectedProduct && (
        <div>
          <button onClick={() => setSelectedProduct(null)}>
            Back
          </button>

          <h2>{selectedProduct.title}</h2>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            width="150"
          />
          <p>{selectedProduct.description}</p>
          <p>${selectedProduct.price}</p>
          <p>Rating: {selectedProduct.rating.rate} </p>
        </div>
      )}
    </div>
  )
}

export default App