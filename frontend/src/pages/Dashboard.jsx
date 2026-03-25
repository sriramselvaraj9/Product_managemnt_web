import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useProductStore } from '../store/productStore'
import '../styles/dashboard.css'

/**
 * Dashboard Component - Main product listing page
 */
export default function Dashboard() {
  const { user, logout } = useAuthStore()
  const { products, isLoading, error, fetchProducts, deleteProduct } = useProductStore()
  const token = useAuthStore(state => state.token)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stockQuantity: '',
    category: ''
  })

  useEffect(() => {
    if (token) {
      fetchProducts(token)
    }
  }, [token])

  const handleAddProduct = async (e) => {
    e.preventDefault()
    const { createProduct } = useProductStore.getState()
    const success = await createProduct(newProduct, token)
    if (success) {
      setNewProduct({
        name: '',
        description: '',
        price: '',
        stockQuantity: '',
        category: ''
      })
      setShowAddForm(false)
    }
  }

  const handleDeleteProduct = async (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id, token)
    }
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Product Dashboard</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}!</span>
          <span className="role-badge">{user?.role}</span>
          <button onClick={logout} className="btn-logout">Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        {user?.role === 'ADMIN' && (
          <div className="admin-actions">
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn-primary"
            >
              {showAddForm ? 'Cancel' : '+ Add New Product'}
            </button>
          </div>
        )}

        {showAddForm && user?.role === 'ADMIN' && (
          <div className="add-product-form">
            <h2>Add New Product</h2>
            <form onSubmit={handleAddProduct}>
              <div className="from-row">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="from-row">
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Stock Quantity</label>
                  <input
                    type="number"
                    value={newProduct.stockQuantity}
                    onChange={(e) => setNewProduct({...newProduct, stockQuantity: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  rows={3}
                />
              </div>

              <button type="submit" className="btn-primary">Create Product</button>
            </form>
          </div>
        )}

        <div className="products-section">
          <h2>All Products</h2>
          
          {error && <div className="error-message">{error}</div>}
          
          {isLoading ? (
            <p className="loading">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="no-products">No products available</p>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    {product.category && <span className="category-badge">{product.category}</span>}
                  </div>
                  
                  {product.description && (
                    <p className="product-description">{product.description}</p>
                  )}
                  
                  <div className="product-details">
                    <span className="price">${product.price?.toFixed(2)}</span>
                    <span className="stock">Stock: {product.stockQuantity}</span>
                  </div>

                  {user?.role === 'ADMIN' && (
                    <div className="product-actions">
                      <button className="btn-secondary">Edit</button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
