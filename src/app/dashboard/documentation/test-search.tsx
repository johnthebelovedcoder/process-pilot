'use client'

import { useState } from 'react'
import { DocumentSearch } from '@/components/DocumentSearch'

export default function TestSearchPage() {
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [savedSearches, setSavedSearches] = useState<string[]>([])

  const handleSearch = (filters: { query: string; status: string; department: string; tags: string[] }) => {
    console.log('Search filters:', filters)
    // In a real app, this would call an API
    setSearchResults([
      { id: 1, title: 'Sample Document 1', description: 'This is a sample document' },
      { id: 2, title: 'Sample Document 2', description: 'This is another sample document' }
    ])
  }

  const handleSaveSearch = (query: string) => {
    if (query && !savedSearches.includes(query)) {
      setSavedSearches(prev => [...prev, query])
    }
  }

  const departments = [
    { id: 'hr', name: 'Human Resources' },
    { id: 'finance', name: 'Finance' },
    { id: 'it', name: 'Information Technology' }
  ]

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Document Search Test</h1>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <DocumentSearch 
          onSearch={handleSearch}
          savedSearches={savedSearches}
          onSaveSearch={handleSaveSearch}
          departments={departments}
        />
      </div>
      
      {searchResults.length > 0 && (
        <div className="bg-card p-6 rounded-lg border border-border">
          <h2 className="text-xl font-semibold mb-4">Search Results</h2>
          <div className="space-y-4">
            {searchResults.map(result => (
              <div key={result.id} className="p-4 border border-border rounded-lg">
                <h3 className="font-medium">{result.title}</h3>
                <p className="text-sm text-muted-foreground">{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}