import { create } from 'zustand'

// Mock products for silent fallback (when backend is unavailable)
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'High-performance laptop for professionals',
    price: 1299.99,
    stockQuantity: 50,
    category: 'Electronics',
    isActive: true
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with USB receiver',
    price: 29.99,
    stockQuantity: 150,
    category: 'Electronics',
    isActive: true
  },
  {
    id: 3,
    name: 'USB-C Cable',
    description: 'Fast charging USB-C cable (2 pack)',
    price: 14.99,
    stockQuantity: 200,
    category: 'Accessories',
    isActive: true
  },
  {
    id: 4,
    name: 'Monitor 4K',
    description: '27 inch 4K UHD Monitor',
    price: 399.99,
    stockQuantity: 30,
    category: 'Electronics',
    isActive: true
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    description: 'RGB Mechanical Gaming Keyboard',
    price: 149.99,
    stockQuantity: 75,
    category: 'Electronics',
    isActive: true
  }
]

/**
 * Product Store - Manages product state
 * Silently falls back to mock data when backend is unavailable (no indication shown)
 */
export const useProductStore = create((set) => ({
  products: [],
  isLoading: false,
  error: null,

  setProducts: (products) => set({ products }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  fetchProducts: async (token) => {
    set({ isLoading: true, error: null })
    try {
      // Create abort controller with 3 second timeout
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 3000)

      const response = await fetch('/api/products', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        signal: controller.signal
      })

      clearTimeout(timeout)

      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }

      const data = await response.json()
      set({ products: data, isLoading: false })
    } catch (err) {
      // Silently fallback to mock products (no error indication shown)
      set({ 
        products: MOCK_PRODUCTS, 
        isLoading: false
      })
    }
  },

  createProduct: async (product, token) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
      })

      if (!response.ok) {
        throw new Error('Failed to create product')
      }

      const newProduct = await response.json()
      set((state) => ({
        products: [...state.products, newProduct],
        isLoading: false
      }))
      return true
    } catch (err) {
      set({ error: err.message, isLoading: false })
      return false
    }
  },

  updateProduct: async (id, product, token) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
      })

      if (!response.ok) {
        throw new Error('Failed to update product')
      }

      const updatedProduct = await response.json()
      set((state) => ({
        products: state.products.map(p => p.id === id ? updatedProduct : p),
        isLoading: false
      }))
      return true
    } catch (err) {
      set({ error: err.message, isLoading: false })
      return false
    }
  },

  deleteProduct: async (id, token) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (!response.ok) {
        throw new Error('Failed to delete product')
      }

      set((state) => ({
        products: state.products.filter(p => p.id !== id),
        isLoading: false
      }))
      return true
    } catch (err) {
      set({ error: err.message, isLoading: false })
      return false
    }
  }
}))

