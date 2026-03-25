import { create } from 'zustand'

/**
 * Mock Auth Store - For frontend-only demo without backend
 */
export const useMockAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,
  isMockMode: true,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    localStorage.setItem('token', token)
    set({ token })
  },
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  login: async (username, password) => {
    set({ isLoading: true, error: null })
    
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Mock users
    const mockUsers = {
      admin: { password: 'admin@123', role: 'ADMIN' },
      user: { password: 'user@123', role: 'USER' }
    }

    if (mockUsers[username] && mockUsers[username].password === password) {
      const mockToken = 'mock_token_' + Math.random().toString(36).substr(2, 9)
      set({ 
        token: mockToken,
        user: {
          id: 1,
          username: username,
          email: `${username}@busybrains.com`,
          role: mockUsers[username].role
        },
        isLoading: false
      })
      localStorage.setItem('token', mockToken)
      return true
    } else {
      set({ error: 'Invalid credentials', isLoading: false })
      return false
    }
  },

  register: async (username, password, email, firstName, lastName) => {
    set({ isLoading: true, error: null })
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const mockToken = 'mock_token_' + Math.random().toString(36).substr(2, 9)
    set({ 
      token: mockToken,
      user: {
        id: Math.floor(Math.random() * 1000),
        username: username,
        email: email,
        role: 'USER'
      },
      isLoading: false
    })
    localStorage.setItem('token', mockToken)
    return true
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, error: null })
  },

  isAuthenticated: () => {
    const state = useMockAuthStore.getState()
    return !!state.token && !!state.user
  }
}))
