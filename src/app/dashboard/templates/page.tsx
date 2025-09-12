'use client'

import { useState } from 'react'
import { FileText, Search, Filter, Download, Plus, Star, Clock, Users, Zap, CheckCircle, Copy, Eye, Play } from 'lucide-react'

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('popular')

  const categories = [
    { id: 'all', name: 'All Templates', count: 24 },
    { id: 'finance', name: 'Finance', count: 8 },
    { id: 'hr', name: 'Human Resources', count: 6 },
    { id: 'operations', name: 'Operations', count: 7 },
    { id: 'sales', name: 'Sales & Marketing', count: 3 }
  ]

  const processTemplates = [
    {
      id: '1',
      name: 'Invoice Processing Workflow',
      category: 'finance',
      description: 'Standard accounts payable process for invoice receipt, approval, and payment',
      steps: 8,
      avgTime: '2-4 hours',
      difficulty: 'Easy',
      rating: 4.8,
      uses: 1240,
      tags: ['Finance', 'Approval', 'Automation'],
      featured: true,
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Employee Onboarding Process',
      category: 'hr',
      description: 'Complete new hire workflow from offer acceptance to first day setup',
      steps: 12,
      avgTime: '3-5 days',
      difficulty: 'Medium',
      rating: 4.9,
      uses: 890,
      tags: ['HR', 'Onboarding', 'Documentation'],
      featured: true,
      lastUpdated: '2024-01-10'
    },
    {
      id: '3',
      name: 'Customer Support Ticket Resolution',
      category: 'operations',
      description: 'Structured approach to handling customer support requests from intake to resolution',
      steps: 6,
      avgTime: '2-6 hours',
      difficulty: 'Easy',
      rating: 4.6,
      uses: 2100,
      tags: ['Support', 'Customer Service', 'Escalation'],
      featured: false,
      lastUpdated: '2024-01-08'
    },
    {
      id: '4',
      name: 'Purchase Order Approval',
      category: 'finance',
      description: 'Multi-level approval workflow for purchase orders based on amount thresholds',
      steps: 5,
      avgTime: '1-2 days',
      difficulty: 'Easy',
      rating: 4.7,
      uses: 650,
      tags: ['Procurement', 'Approval', 'Budget'],
      featured: false,
      lastUpdated: '2024-01-12'
    },
    {
      id: '5',
      name: 'Expense Report Processing',
      category: 'finance',
      description: 'Employee expense submission, review, and reimbursement workflow',
      steps: 7,
      avgTime: '3-5 days',
      difficulty: 'Medium',
      rating: 4.4,
      uses: 980,
      tags: ['Expenses', 'Reimbursement', 'Approval'],
      featured: false,
      lastUpdated: '2024-01-05'
    },
    {
      id: '6',
      name: 'Lead Qualification Process',
      category: 'sales',
      description: 'Sales process for qualifying and nurturing potential customers',
      steps: 9,
      avgTime: '1-2 weeks',
      difficulty: 'Medium',
      rating: 4.5,
      uses: 420,
      tags: ['Sales', 'CRM', 'Lead Generation'],
      featured: false,
      lastUpdated: '2024-01-03'
    },
    {
      id: '7',
      name: 'Performance Review Cycle',
      category: 'hr',
      description: 'Annual employee performance evaluation and feedback process',
      steps: 10,
      avgTime: '2-3 weeks',
      difficulty: 'Hard',
      rating: 4.3,
      uses: 320,
      tags: ['HR', 'Performance', 'Reviews'],
      featured: false,
      lastUpdated: '2023-12-28'
    },
    {
      id: '8',
      name: 'Inventory Management Cycle',
      category: 'operations',
      description: 'Regular inventory counting, reconciliation, and restocking process',
      steps: 8,
      avgTime: '1-2 days',
      difficulty: 'Medium',
      rating: 4.2,
      uses: 540,
      tags: ['Inventory', 'Operations', 'Supply Chain'],
      featured: false,
      lastUpdated: '2024-01-01'
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Hard': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredTemplates = processTemplates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case 'popular': return b.uses - a.uses
      case 'rating': return b.rating - a.rating
      case 'recent': return new Date(b.lastUpdated) - new Date(a.lastUpdated)
      case 'name': return a.name.localeCompare(b.name)
      default: return 0
    }
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Process Templates</h1>
          <p className="text-muted-foreground mt-2">Pre-built process templates to accelerate your workflow implementation</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="border border-input hover:bg-accent px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Create Template</span>
          </button>
          <button className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download className="h-4 w-4" />
            <span>Import Template</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 space-y-6">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-sm ${
                    selectedCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">{category.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Difficulty Level</h3>
            <div className="space-y-2">
              {['Easy', 'Medium', 'Hard'].map((level) => (
                <label key={level} className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="rounded border-border text-primary focus:ring-primary" 
                  />
                  <span className="text-sm text-foreground">{level}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['Finance', 'HR', 'Approval', 'Automation', 'Customer Service', 'Sales', 'Operations', 'Compliance'].map((tag) => (
                <span 
                  key={tag} 
                  className="px-2 py-1 text-xs bg-muted text-foreground rounded-full cursor-pointer hover:bg-accent transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Template Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Templates</span>
                <span className="font-medium">{processTemplates.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Featured</span>
                <span className="font-medium text-primary">{processTemplates.filter(t => t.featured).length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg. Rating</span>
                <span className="font-medium">4.6</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Most Used</span>
                <span className="font-medium">Customer Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4 bg-card border border-border rounded-lg p-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search templates by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
              />
            </div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="recent">Recently Updated</option>
              <option value="name">Name A-Z</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg hover:bg-accent text-sm">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Featured Templates */}
          {selectedCategory === 'all' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Featured Templates</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {sortedTemplates.filter(template => template.featured).map((template) => (
                  <div key={template.id} className="bg-card border-2 border-primary/20 rounded-lg p-6 hover:border-primary/40 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium text-primary">Featured</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-muted-foreground">{template.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2">{template.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{template.description}</p>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          <span>{template.steps} steps</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{template.avgTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{template.uses.toLocaleString()} uses</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(template.difficulty)}`}>
                        {template.difficulty}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {template.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 text-xs bg-muted text-foreground rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="flex-1 bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                        <Play className="h-4 w-4" />
                        <span>Use Template</span>
                      </button>
                      <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Templates Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              {selectedCategory === 'all' ? 'All Templates' : categories.find(c => c.id === selectedCategory)?.name}
              <span className="text-sm font-normal text-muted-foreground ml-2">
                ({sortedTemplates.length} {sortedTemplates.length === 1 ? 'template' : 'templates'})
              </span>
            </h2>
            
            <div className="grid gap-4">
              {sortedTemplates.map((template) => (
                <div key={template.id} className="bg-card border border-border rounded-lg p-6 hover:border-border hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-foreground truncate">{template.name}</h3>
                        {template.featured && <Star className="h-4 w-4 text-yellow-500 fill-current flex-shrink-0" />}
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{template.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4" />
                          <span>{template.steps} steps</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{template.avgTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{template.uses.toLocaleString()} uses</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span>{template.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(template.difficulty)}`}>
                        {template.difficulty}
                      </span>
                      <button className="bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                        <Play className="h-4 w-4" />
                        <span>Use</span>
                      </button>
                      <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs bg-muted text-foreground rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                    Last updated: {new Date(template.lastUpdated).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}