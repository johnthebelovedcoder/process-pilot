'use client'

import { Link, useLocation } from 'react-router-dom'
import { 
  FileText, 
  BookOpen, 
  Search, 
  Plus,
  BarChart3,
  Users,
  Settings,
  ChevronRight
} from 'lucide-react'

const navigation = [
  { name: 'Overview', href: '/dashboard/documentation', icon: BookOpen },
  { name: 'Documentation', href: '/dashboard/documentation/simple-list', icon: FileText },
  { name: 'Search', href: '/dashboard/documentation/search', icon: Search },
  { name: 'Analytics', href: '/dashboard/documentation/analytics', icon: BarChart3 },
  { name: 'Collaboration', href: '/dashboard/documentation/collaboration', icon: Users },
  { name: 'Settings', href: '/dashboard/documentation/settings', icon: Settings },
]

export function DocumentationNav() {
  const location = useLocation()
  
  return (
    <nav className="space-y-1">
      {navigation.map((item) => {
        const isActive = location.pathname === item.href
        const Icon = item.icon
        
        return (
          <Link
            key={item.name}
            to={item.href}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}