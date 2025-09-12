'use client'

import { Link } from 'react-router-dom'
import { FileText, BookOpen, Search, Plus, BarChart3, Users, Settings, FileText as FileTextIcon } from 'lucide-react'

export default function ModernDocumentationTestPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Modern Documentation UI Tests</h1>
        <Link 
          to="/dashboard/documentation/modern-list"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          View Modern UI
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border">
          <h2 className="text-xl font-semibold mb-4">Modern List View</h2>
          <p className="text-muted-foreground mb-4">
            A completely redesigned documentation list view with improved filtering, 
            search capabilities, and a modern card-based layout.
          </p>
          <Link 
            to="/dashboard/documentation/modern-list"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <FileText className="h-4 w-4" />
            View Modern List
          </Link>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border">
          <h2 className="text-xl font-semibold mb-4">Business Documentation View</h2>
          <p className="text-muted-foreground mb-4">
            A professional business documentation view with standard operating procedure formatting,
            process intelligence, and collaborative features.
          </p>
          <Link 
            to="/dashboard/documentation/doc-001/business-view"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <FileTextIcon className="h-4 w-4" />
            View Business Documentation
          </Link>
        </div>
      </div>
      
      <div className="bg-card p-6 rounded-xl border border-border">
        <h2 className="text-xl font-semibold mb-4">Key Improvements</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-start gap-2">
            <Plus className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span>Standard business documentation formatting with proper headings and sections</span>
          </li>
          <li className="flex items-start gap-2">
            <Search className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span>Process intelligence dashboard with metrics and KPIs</span>
          </li>
          <li className="flex items-start gap-2">
            <BarChart3 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span>Compliance monitoring and risk assessment features</span>
          </li>
          <li className="flex items-start gap-2">
            <Users className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span>Collaborative commenting and activity tracking</span>
          </li>
          <li className="flex items-start gap-2">
            <Settings className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span>Version control and document lifecycle management</span>
          </li>
        </ul>
      </div>
    </div>
  )
}