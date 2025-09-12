'use client'

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllDocuments } from '@/lib/documentation-data'

export default function TestDocumentationPage() {
  const [documents, setDocuments] = useState<any[]>([])

  useEffect(() => {
    const docs = getAllDocuments()
    setDocuments(docs)
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Test Documentation Page</h1>
      
      <div className="mb-6 p-4 bg-muted rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Available Documents</h2>
        <ul className="space-y-2">
          {documents.map((doc) => (
            <li key={doc.id} className="flex items-center justify-between">
              <span>{doc.title}</span>
              <Link 
                to={`/dashboard/documentation/${doc.id}`} 
                className="text-primary hover:underline"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Test Links</h2>
        <div className="flex flex-wrap gap-4">
          <Link 
            to="/dashboard/documentation/modern-list" 
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Modern List View
          </Link>
          <Link 
            to="/dashboard/documentation/test-modern" 
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80"
          >
            Modern UI Test Page
          </Link>
          <Link 
            to="/dashboard/documentation/test-components" 
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80"
          >
            Test Components
          </Link>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded-lg">
        <h3 className="font-medium mb-2">Instructions</h3>
        <p className="text-sm text-muted-foreground">
          This page is for testing documentation routing and components. 
          Click the links above to navigate between different views.
        </p>
      </div>
    </div>
  )
}