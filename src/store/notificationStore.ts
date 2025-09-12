import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Notification {
  id: string
  title: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  timestamp: Date
  read: boolean
  action?: () => void
}

interface NotificationState {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  removeNotification: (id: string) => void
  clearAll: () => void
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: [],
      addNotification: (notification) => 
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Math.random().toString(36).substr(2, 9),
              timestamp: new Date(),
              read: false
            },
            ...state.notifications
          ]
        })),
      markAsRead: (id) => 
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          )
        })),
      markAllAsRead: () => 
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true }))
        })),
      removeNotification: (id) => 
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id)
        })),
      clearAll: () => set({ notifications: [] })
    }),
    {
      name: 'notification-storage',
    }
  )
)