import { create } from 'zustand'

/**
 * Mock Product Store - For frontend-only demo without backend
 */
export const useMockProductStore = create((set) => ({
  products: [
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
  ],
  isLoading: false,
  error: null,

  setProducts: (products) => set({ products }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  fetchProducts: async () => {
    set({ isLoading: true, error: null })
    await new Promise(resolve => setTimeout(resolve, 300))
    set({ isLoading: false })
  },

  createProduct: async (product) => {
    set({ isLoading: true, error: null })
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const newProduct = {
      ...product,
      id: Math.max(...useMockProductStore.getState().products.map(p => p.id), 0) + 1,
      isActive: true
    }
    
    set((state) => ({
      products: [...state.products, newProduct],
      isLoading: false
    }))
    return true
  },

  updateProduct: async (id, product) => {
    set({ isLoading: true, error: null })
    await new Promise(resolve => setTimeout(resolve, 300))
    
    set((state) => ({
      products: state.products.map(p => p.id === id ? { ...product, id } : p),
      isLoading: false
    }))
    return true
  },

  deleteProduct: async (id) => {
    set({ isLoading: true, error: null })
    await new Promise(resolve => setTimeout(resolve, 300))
    
    set((state) => ({
      products: state.products.filter(p => p.id !== id),
      isLoading: false
    }))
    return true
  }
}))
