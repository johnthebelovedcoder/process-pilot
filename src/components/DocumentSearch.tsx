import { Search, X, Filter, Save } from 'lucide-react'
import { useState } from 'react'

interface SearchFilters {
  query: string
  status: string
  department: string
  tags: string[]
}

interface DocumentSearchProps {
  onSearch: (filters: SearchFilters) => void
  savedSearches: string[]
  onSaveSearch: (query: string) => void
  departments: { id: string; name: string }[]
}

export function DocumentSearch({ 
  onSearch, 
  savedSearches, 
  onSaveSearch,
  departments
}: DocumentSearchProps) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [department, setDepartment] = useState('all')
  const [tags, setTags] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [showSavedSearches, setShowSavedSearches] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch({ query, status, department, tags })
  }

  const addTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
    }
  }

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag))
  }

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documents..."
              className="w-full pl-10 pr-4 py-2 border border-input rounded-l-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            
            {/* Saved Searches Dropdown */}
            {savedSearches.length > 0 && (
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <button
                  type="button"
                  onClick={() => setShowSavedSearches(!showSavedSearches)}
                  className="p-1 text-muted-foreground hover:text-foreground"
                >
                  <Save className="h-4 w-4" />
                </button>
                
                {showSavedSearches && (
                  <div className="absolute right-0 mt-1 w-64 bg-background border border-border rounded-lg shadow-lg z-10">
                    <div className="p-2 border-b border-border">
                      <h4 className="text-sm font-medium">Saved Searches</h4>
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                      {savedSearches.map((search, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setQuery(search)
                            setShowSavedSearches(false)
                          }}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-accent"
                        >
                          {search}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 flex items-center space-x-2 border-y border-input ${
              showFilters ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </button>
          
          <button
            type="submit"
            className="px-4 bg-primary text-primary-foreground rounded-r-lg hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="review">In Review</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map(tag => (
                  <span 
                    key={tag} 
                    className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {tag}
                    <button 
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add tag..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    addTag(e.currentTarget.value)
                    e.currentTarget.value = ''
                  }
                }}
                className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => {
                setStatus('all')
                setDepartment('all')
                setTags([])
              }}
              className="px-3 py-1.5 text-sm border border-input rounded-lg hover:bg-accent"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={() => query && onSaveSearch(query)}
              className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80"
            >
              Save Search
            </button>
          </div>
        </div>
      )}
    </div>
  )
}