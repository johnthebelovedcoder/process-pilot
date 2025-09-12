'use client'

import { useState } from 'react'
import { Breadcrumb } from '@/components/Breadcrumb'
import { StatusBadge } from '@/components/StatusBadge'
import { DocumentSearch } from '@/components/DocumentSearch'

export default function ComponentTestPage() {
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [savedSearches, setSavedSearches] = useState<string[]>([])
  
  const departments = [
    { id: 'hr', name: 'Human Resources' },
    { id: 'finance', name: 'Finance' },
    { id: 'it', name: 'Information Technology' }
  ]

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

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Component Tests</h1>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Breadcrumb Component</h2>
        <Breadcrumb items={[
          { name: 'Process Documentation', href: '/dashboard/documentation' },
          { name: 'Employee Recruitment Process' }
        ]} />
      </div>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Status Badge Component</h2>
        <div className="flex flex-wrap gap-4">
          <StatusBadge status="published" />
          <StatusBadge status="draft" />
          <StatusBadge status="review" />
          <StatusBadge status="archived" />
          <StatusBadge status="generating" />
          <StatusBadge status="completed" />
        </div>
      </div>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Document Search Component</h2>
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