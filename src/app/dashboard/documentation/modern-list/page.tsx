'use client'

import { useState, useMemo } from 'react'
import { 
  FileText, 
  Plus, 
  Search, 
  Grid3X3, 
  List, 
  ChevronLeft, 
  ChevronRight, 
  Filter,
  BookOpen,
  Clock,
  User,
  Tag,
  Eye,
  Star,
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'
import { Link } from 'react-router-dom'

// Mock data
const documents = [
  {
    id: 'doc-001',
    title: 'Employee Recruitment Process',
    description: 'Complete process documentation for recruiting new employees',
    department: 'Human Resources',
    author: 'Sarah Johnson',
    updated: '2023-06-15',
    status: 'published',
    views: 124,
    likes: 15,
    readTime: 8,
    tags: ['HR', 'Recruitment', 'Onboarding']
  },
  {
    id: 'doc-002',
    title: 'Invoice Processing Workflow',
    description: 'Standard accounts payable process for invoice receipt and payment',
    department: 'Finance',
    author: 'David Kim',
    updated: '2023-06-12',
    status: 'review',
    views: 89,
    likes: 23,
    readTime: 6,
    tags: ['Finance', 'Accounts Payable', 'Workflow']
  },
  {
    id: 'doc-003',
    title: 'Customer Onboarding Process',
    description: 'Complete workflow for onboarding new customers from initial contact to active user',
    department: 'Sales',
    author: 'Michael Chen',
    updated: '2023-06-10',
    status: 'published',
    views: 204,
    likes: 32,
    readTime: 12,
    tags: ['Sales', 'Onboarding', 'Customer Success']
  },
  {
    id: 'doc-004',
    title: 'IT System Maintenance',
    description: 'Regular maintenance procedures for critical IT systems and infrastructure',
    department: 'IT',
    author: 'Emma Rodriguez',
    updated: '2023-06-08',
    status: 'published',
    views: 156,
    likes: 18,
    readTime: 15,
    tags: ['IT', 'Maintenance', 'Infrastructure']
  },
  {
    id: 'doc-005',
    title: 'Compliance Audit Procedures',
    description: 'Step-by-step procedures for conducting internal compliance audits',
    department: 'Legal',
    author: 'James Wilson',
    updated: '2023-06-05',
    status: 'draft',
    views: 72,
    likes: 9,
    readTime: 18,
    tags: ['Legal', 'Compliance', 'Audit']
  },
  {
    id: 'doc-006',
    title: 'Marketing Campaign Launch',
    description: 'Standard process for planning and executing marketing campaigns',
    department: 'Marketing',
    author: 'Lisa Thompson',
    updated: '2023-06-01',
    status: 'published',
    views: 98,
    likes: 14,
    readTime: 10,
    tags: ['Marketing', 'Campaigns', 'Execution']
  }
]

const departments = [
  { id: 'all', name: 'All Departments', count: 146 },
  { id: 'hr', name: 'Human Resources', count: 24 },
  { id: 'finance', name: 'Finance', count: 18 },
  { id: 'sales', name: 'Sales', count: 32 },
  { id: 'marketing', name: 'Marketing', count: 15 },
  { id: 'it', name: 'IT', count: 22 },
  { id: 'legal', name: 'Legal', count: 8 },
  { id: 'operations', name: 'Operations', count: 27 }
]

const statusOptions = [
  { id: 'all', name: 'All Status' },
  { id: 'published', name: 'Published' },
  { id: 'review', name: 'In Review' },
  { id: 'draft', name: 'Draft' }
]

export default function ModernProcessDocumentationPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    documents.forEach(doc => {
      doc.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags)
  }, [])

  // Filter documents based on search and filters
  const filteredDocuments = useMemo(() => {
    return documents.filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           doc.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesDepartment = selectedDepartment === 'all' || doc.department.toLowerCase() === selectedDepartment
      
      const matchesStatus = selectedStatus === 'all' || doc.status === selectedStatus
      
      const matchesTags = selectedTags.length === 0 || 
                         selectedTags.every(tag => doc.tags.includes(tag))
      
      return matchesSearch && matchesDepartment && matchesStatus && matchesTags
    })
  }, [searchQuery, selectedDepartment, selectedStatus, selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedDepartment('all')
    setSelectedStatus('all')
    setSelectedTags([])
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'review':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-500" />
      default:
        return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Published'
      case 'review':
        return 'In Review'
      case 'draft':
        return 'Draft'
      default:
        return status
    }
  }

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-card border-r border-border flex flex-col transition-all duration-300`}>
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && <h2 className="text-lg font-semibold">Filters</h2>}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1 hover:bg-accent rounded-md"
            >
              {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>
        </div>
        
        {!sidebarCollapsed && (
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Departments */}
            <div>
              <h3 className="text-sm font-medium mb-2">Departments</h3>
              <div className="space-y-1">
                {departments.map((dept) => (
                  <button
                    key={dept.id}
                    onClick={() => setSelectedDepartment(dept.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left text-sm ${
                      selectedDepartment === dept.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <span>{dept.name}</span>
                    <span className="text-xs bg-muted px-1.5 py-0.5 rounded-full">{dept.count}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Status */}
            <div>
              <h3 className="text-sm font-medium mb-2">Status</h3>
              <div className="space-y-1">
                {statusOptions.map((status) => (
                  <button
                    key={status.id}
                    onClick={() => setSelectedStatus(status.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-left text-sm ${
                      selectedStatus === status.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    {status.id !== 'all' && getStatusIcon(status.id)}
                    <span>{status.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Tags */}
            <div>
              <h3 className="text-sm font-medium mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-2 py-1 text-xs rounded-full ${
                      selectedTags.includes(tag)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-accent'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-card border-b border-border p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Process Documentation</h1>
              <p className="text-muted-foreground mt-1">
                {selectedDepartment === 'all' 
                  ? 'All business processes' 
                  : `${departments.find(d => d.id === selectedDepartment)?.name} processes`}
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
        </div>

        {/* Filters and Search */}
        <div className="bg-background border-b border-border p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
              />
              
              {/* Active filters indicator */}
              {(selectedDepartment !== 'all' || selectedStatus !== 'all' || selectedTags.length > 0) && (
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                    Filters active
                  </span>
                </div>
              )}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-3 py-2 border border-input rounded-lg ${
                  showFilters ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'
                }`}
              >
                <Filter className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
              
              <div className="flex border border-input rounded-lg overflow-hidden">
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
          
          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-card border border-border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Advanced Filters</h3>
                <button 
                  onClick={clearFilters}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Clear all
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Department</label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
                  >
                    {departments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
                  >
                    {statusOptions.map(status => (
                      <option key={status.id} value={status.id}>{status.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-2 py-1 text-xs rounded-full flex items-center ${
                          selectedTags.includes(tag)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-accent'
                        }`}
                      >
                        {tag}
                        {selectedTags.includes(tag) && (
                          <X className="ml-1 h-3 w-3" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Info */}
        <div className="bg-muted border-b border-border p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredDocuments.length} of {documents.length} documents
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select className="text-sm border border-input rounded bg-background px-2 py-1">
                <option>Last Updated</option>
                <option>Most Viewed</option>
                <option>Most Liked</option>
                <option>Title</option>
              </select>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredDocuments.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No documents found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filter criteria
              </p>
              <button 
                onClick={clearFilters}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Clear Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 text-xs rounded-full flex items-center gap-1 ${
                          doc.status === 'published' 
                            ? 'bg-green-100 text-green-800' 
                            : doc.status === 'review' 
                              ? 'bg-yellow-100 text-yellow-800' 
                              : 'bg-gray-100 text-gray-800'
                        }`}>
                          {getStatusIcon(doc.status)}
                          {getStatusText(doc.status)}
                        </span>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-accent rounded">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <Link to={`/dashboard/documentation/${doc.id}`}>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">{doc.title}</h3>
                    </Link>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{doc.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {doc.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-muted text-xs rounded-full">
                          {tag}
                        </span>
                      ))}
                      {doc.tags.length > 3 && (
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          +{doc.tags.length - 3}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {doc.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {doc.readTime} min
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {doc.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {doc.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted px-5 py-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{doc.department}</span>
                    <Link 
                      to={`/dashboard/documentation/${doc.id}`}
                      className="text-sm text-primary hover:underline"
                    >
                      View Document
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="divide-y divide-border">
                {filteredDocuments.map((doc) => (
                  <div key={doc.id} className="p-4 hover:bg-accent/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <Link to={`/dashboard/documentation/${doc.id}`}>
                              <h3 className="font-semibold hover:text-primary truncate">{doc.title}</h3>
                            </Link>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{doc.description}</p>
                            
                            <div className="flex flex-wrap gap-1 mt-2">
                              {doc.tags.slice(0, 4).map((tag, index) => (
                                <span key={index} className="px-2 py-1 bg-muted text-xs rounded-full">
                                  {tag}
                                </span>
                              ))}
                              {doc.tags.length > 4 && (
                                <span className="px-2 py-1 bg-muted text-xs rounded-full">
                                  +{doc.tags.length - 4}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 pl-4">
                            <div className="text-right text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Eye className="h-3 w-3" />
                                  {doc.views}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3" />
                                  {doc.likes}
                                </span>
                              </div>
                              <div className="mt-1 flex items-center gap-2 text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {doc.author}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {doc.readTime} min
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-end gap-2">
                              <span className={`px-2 py-1 text-xs rounded-full flex items-center gap-1 ${
                                doc.status === 'published' 
                                  ? 'bg-green-100 text-green-800' 
                                  : doc.status === 'review' 
                                    ? 'bg-yellow-100 text-yellow-800' 
                                    : 'bg-gray-100 text-gray-800'
                              }`}>
                                {getStatusIcon(doc.status)}
                                {getStatusText(doc.status)}
                              </span>
                              <Link 
                                to={`/dashboard/documentation/${doc.id}`}
                                className="text-sm text-primary hover:underline"
                              >
                                View
                              </Link>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-muted-foreground">{doc.department}</span>
                          <span className="text-xs text-muted-foreground">Updated {doc.updated}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}