'use client'

import { useState } from 'react'
import { 
  FileText, 
  Plus,
  Search,
  Grid3X3,
  List,
  BookOpen,
  Calendar,
  User,
  Tag,
  Star,
  Filter,
  ChevronDown,
  Eye,
  Clock,
  Building2,
  Users,
  Shield,
  Zap,
  BarChart3,
  GitBranch,
  TrendingUp
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

// Mock documentation data based on PRD requirements
const documentationCategories = [
  {
    id: 'process-discovery',
    name: 'Process Discovery',
    description: 'AI-powered process mapping and documentation',
    icon: Zap,
    count: 24,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
  },
  {
    id: 'documentation',
    name: 'Process Documentation',
    description: 'Comprehensive process guides and manuals',
    icon: FileText,
    count: 32,
    color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    id: 'optimization',
    name: 'Process Optimization',
    description: 'AI recommendations for process improvements',
    icon: TrendingUp,
    count: 18,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
  },
  {
    id: 'compliance',
    name: 'Compliance & Auditing',
    description: 'Regulatory compliance documentation and tracking',
    icon: Shield,
    count: 15,
    color: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
  },
  {
    id: 'analytics',
    name: 'Process Analytics',
    description: 'Performance metrics and insights',
    icon: BarChart3,
    count: 12,
    color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'
  },
  {
    id: 'integrations',
    name: 'System Integrations',
    description: 'API documentation and connector guides',
    icon: GitBranch,
    count: 9,
    color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400'
  }
]

const recentDocuments = [
  {
    id: 'doc-001',
    title: 'Customer Onboarding Process',
    description: 'Complete workflow for onboarding new customers from initial contact to active user',
    category: 'Process Documentation',
    author: 'Sarah Johnson',
    updated: '2 hours ago',
    status: 'published',
    type: 'guide',
    views: 124,
    likes: 15
  },
  {
    id: 'doc-002',
    title: 'Invoice Processing Optimization',
    description: 'AI recommendations for reducing invoice processing time by 35%',
    category: 'Process Optimization',
    author: 'Michael Chen',
    updated: '1 day ago',
    status: 'review',
    type: 'recommendation',
    views: 89,
    likes: 23
  },
  {
    id: 'doc-003',
    title: 'GDPR Compliance Checklist',
    description: 'Step-by-step guide for maintaining GDPR compliance in customer data handling',
    category: 'Compliance',
    author: 'Alex Kumar',
    updated: '3 days ago',
    status: 'published',
    type: 'checklist',
    views: 256,
    likes: 31
  },
  {
    id: 'doc-004',
    title: 'Sales Process Discovery Report',
    description: 'AI-generated analysis of sales team workflows and bottlenecks',
    category: 'Process Discovery',
    author: 'Emma Rodriguez',
    updated: '1 week ago',
    status: 'published',
    type: 'report',
    views: 178,
    likes: 12
  }
]

export default function DocumentationPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredDocuments = recentDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Process Documentation</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive documentation for all your business processes
          </p>
        </div>
        <Link 
          to="/dashboard/documentation/new"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Document</span>
        </Link>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documentationCategories.map((category) => {
          const Icon = category.icon
          return (
            <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${category.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-medium">{category.count} documents</span>
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Controls */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {documentationCategories.map(category => (
                <option key={category.id} value={category.name}>{category.name}</option>
              ))}
            </select>

            <div className="flex border border-input rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 border-l border-input ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc) => (
            <Card key={doc.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="p-5 pb-3">
                <div className="flex items-start justify-between">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      doc.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      doc.status === 'review' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-5 pt-0">
                <Link to={`/dashboard/documentation/${doc.id}`}>
                  <h3 className="text-lg font-semibold mb-2 hover:text-primary transition-colors">
                    {doc.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground text-sm mb-4">
                  {doc.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{doc.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{doc.updated}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{doc.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span>{doc.likes}</span>
                    </div>
                  </div>
                  <button className="text-sm text-primary hover:underline">
                    View
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg">
          <div className="grid grid-cols-1 divide-y divide-border">
            {filteredDocuments.map((doc) => (
              <div key={doc.id} className="p-4 hover:bg-accent/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    
                    <div className="flex-1 min-w-0">
                      <Link to={`/dashboard/documentation/${doc.id}`}>
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors truncate">
                          {doc.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground truncate">
                        {doc.description}
                      </p>
                      
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>{doc.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{doc.updated}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="h-3 w-3" />
                          <span>{doc.category}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{doc.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span>{doc.likes}</span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        doc.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        doc.status === 'review' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </div>
                  
                  <button className="ml-4 text-sm text-primary hover:underline">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">No documents found</h3>
          <p className="mt-1 text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
          <div className="mt-6">
            <Link 
              to="/dashboard/documentation/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Document</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}