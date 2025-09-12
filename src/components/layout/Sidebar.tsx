'use client'

import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  Zap,
  Shield,
  Activity,
  TrendingUp,
  BarChart3,
  Copy,
  ArrowLeftRight,
  FileBarChart,
  CheckCircle,
  Link2,
  Layers,
  Settings
} from 'lucide-react'
import { useState } from 'react'

const menuStructure = [
  // Top-level items
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, type: 'link' },
  { href: '/dashboard/discovery', label: 'Process Discovery', icon: Search, type: 'link' },
  { href: '/dashboard/documentation', label: 'Documentation', icon: FileText, type: 'link' },
  
  // Process group
  {
    label: 'Process',
    icon: Layers,
    type: 'group',
    children: [
      { href: '/dashboard/templates', label: 'Templates', icon: Copy },
      { href: '/dashboard/optimization', label: 'Optimization', icon: Zap },
      { href: '/dashboard/validation', label: 'Validation', icon: CheckCircle },
      { href: '/dashboard/comparison', label: 'Comparison', icon: ArrowLeftRight },
    ]
  },
  
  // Monitoring group
  {
    label: 'Monitoring',
    icon: BarChart3,
    type: 'group',
    children: [
      { href: '/dashboard/monitoring', label: 'Real-time Monitoring', icon: Activity },
      { href: '/dashboard/analytics', label: 'Process Analytics', icon: BarChart3 },
      { href: '/dashboard/reports', label: 'Reports & Export', icon: FileBarChart },
    ]
  },
  
  // System group
  {
    label: 'System',
    icon: Settings,
    type: 'group',
    children: [
      { href: '/dashboard/compliance', label: 'Compliance', icon: Shield },
      { href: '/dashboard/integrations', label: 'Integration Hub', icon: Link2 },
    ]
  },
  
  // Executive Dashboard at the end
  { href: '/dashboard/executive', label: 'Executive Dashboard', icon: TrendingUp, type: 'link' },
]

export default function Sidebar() {
  const location = useLocation()
  const pathname = location.pathname
  const [collapsed, setCollapsed] = useState(false)
  const [expandedGroups, setExpandedGroups] = useState({
    'Process': false,
    'Monitoring': false,
    'System': false
  })

  const toggleGroup = (groupLabel) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupLabel]: !prev[groupLabel]
    }))
  }

  const isPathInGroup = (children) => {
    return children?.some(child => pathname === child.href)
  }

  const renderMenuItem = (item) => {
    if (item.type === 'group') {
      const isExpanded = expandedGroups[item.label]
      const hasActiveChild = isPathInGroup(item.children)
      const Icon = item.icon

      return (
        <li key={item.label}>
          <button
            onClick={() => !collapsed && toggleGroup(item.label)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${
              hasActiveChild
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon size={20} />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </div>
            {!collapsed && (
              <div className="transform transition-transform">
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </div>
            )}
          </button>
          
          {!collapsed && isExpanded && (
            <ul className="ml-6 mt-1 space-y-1">
              {item.children.map((child) => {
                const ChildIcon = child.icon
                const isActive = pathname === child.href
                
                return (
                  <li key={child.href}>
                                      <Link
                    to={child.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                      <ChildIcon size={16} />
                      <span>{child.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </li>
      )
    } else {
      // Regular link item
      const Icon = item.icon
      const isActive = pathname === item.href
      
      return (
        <li key={item.href}>
                  <Link
          to={item.href}
          className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
            isActive
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-accent hover:text-accent-foreground'
          }`}
        >
            <Icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        </li>
      )
    }
  }

  return (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-64'
      } bg-card border-r border-border h-screen sticky top-0 transition-all duration-300 overflow-y-auto`}
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <h2 className="text-xl font-bold">ProcessPilot</h2>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-accent rounded-md"
        >
          {collapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-1">
          {menuStructure.map(renderMenuItem)}
        </ul>
      </nav>
    </aside>
  )
}