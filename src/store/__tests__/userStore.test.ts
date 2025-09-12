import { useUserStore } from '../userStore'

describe('userStore', () => {
  beforeEach(() => {
    // Clear all mocks and reset store
    useUserStore.setState({ 
      user: null, 
      isAuthenticated: false,
      login: useUserStore.getState().login,
      logout: useUserStore.getState().logout,
      updateProfile: useUserStore.getState().updateProfile
    })
  })

  it('should initialize with default values', () => {
    const { user, isAuthenticated } = useUserStore.getState()
    expect(user).toBeNull()
    expect(isAuthenticated).toBe(false)
  })

  it('should login a user', () => {
    const user = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    }

    useUserStore.getState().login(user)

    const { user: loggedInUser, isAuthenticated } = useUserStore.getState()
    expect(loggedInUser).toEqual(user)
    expect(isAuthenticated).toBe(true)
  })

  it('should logout a user', () => {
    // First login
    const user = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    }

    useUserStore.getState().login(user)
    expect(useUserStore.getState().isAuthenticated).toBe(true)

    // Then logout
    useUserStore.getState().logout()
    expect(useUserStore.getState().user).toBeNull()
    expect(useUserStore.getState().isAuthenticated).toBe(false)
  })

  it('should update user profile', () => {
    const user = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin'
    }

    useUserStore.getState().login(user)
    
    useUserStore.getState().updateProfile({ name: 'Jane Doe' })
    
    const { user: updatedUser } = useUserStore.getState()
    expect(updatedUser?.name).toBe('Jane Doe')
    expect(updatedUser?.email).toBe('john@example.com') // Unchanged
  })
})