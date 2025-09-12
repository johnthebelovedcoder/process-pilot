'use client'

import { useState } from 'react'
import { 
  FileText, 
  Plus,
  Save,
  X,
  AlertCircle,
  CheckCircle,
  Eye,
  Settings,
  Tag,
  User,
  Calendar,
  Clock,
  Building2,
  Users,
  Shield,
  Zap,
  BarChart3,
  GitBranch,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Info,
  Copy,
  Trash2,
  History,
  Share2,
  Download,
  Upload,
  Filter,
  Search,
  List,
  Grid3X3,
  Star,
  Bookmark,
  Edit3,
  Printer
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Label } from '@/components/ui/Label'

const documentTypes = [
  { value: 'guide', label: 'Process Guide', description: 'Step-by-step process documentation' },
  { value: 'procedure', label: 'Standard Procedure', description: 'Official process procedures' },
  { value: 'policy', label: 'Policy Document', description: 'Company policies and guidelines' },
  { value: 'frd', label: 'Functional Requirements', description: 'Technical process specifications' },
  { value: 'prd', label: 'Process Requirements', description: 'Business process requirements' },
  { value: 'brd', label: 'Business Requirements', description: 'Business process documentation' }
]

const categories = [
  'HR & People',
  'Finance & Accounting',
  'Sales & Marketing',
  'Operations',
  'IT & Technology',
  'Legal & Compliance',
  'Customer Success',
  'Product Management',
  'Quality Assurance',
  'Supply Chain'
]

export default function ProcessDocumentationNewPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [documentData, setDocumentData] = useState({
    title: '',
    description: '',
    content: '',
    type: 'guide',
    category: '',
    tags: [] as string[],
    status: 'draft' as 'draft' | 'review' | 'published',
    version: '1.0.0'
  })
  const [newTag, setNewTag] = useState('')

  const steps = [
    { id: 1, title: 'Document Type', description: 'Select the type of document you want to create' },
    { id: 2, title: 'Basic Information', description: 'Provide essential details about your document' },
    { id: 3, title: 'Content', description: 'Write or import your document content' },
    { id: 4, title: 'Review & Publish', description: 'Review and publish your document' }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // In a real app, this would save the document
      console.log('Document created:', documentData)
      navigate('/dashboard/documentation')
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const addTag = () => {
    if (newTag.trim() && !documentData.tags.includes(newTag.trim())) {
      setDocumentData({
        ...documentData,
        tags: [...documentData.tags, newTag.trim()]
      })
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setDocumentData({
      ...documentData,
      tags: documentData.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const handleSaveDraft = () => {
    // In a real app, this would save the document as a draft
    console.log('Document saved as draft:', documentData)
    navigate('/dashboard/documentation')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            to="/dashboard/documentation" 
            className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Documentation</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-3">
          {currentStep === steps.length - 1 && (
            <Button 
              variant="outline" 
              onClick={handleSaveDraft}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Draft</span>
            </Button>
          )}
          <Button 
            onClick={handlePrevious}
            disabled={currentStep === 0}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </Button>
          <Button 
            onClick={handleNext}
            className="flex items-center gap-2"
          >
            <span>{currentStep === steps.length - 1 ? 'Create Document' : 'Next'}</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold">Create New Document</h1>
              <p className="text-muted-foreground mt-1">
                Follow the steps to create your new process documentation
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  index <= currentStep 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step.id}
                </div>
                <div className="ml-2 flex-1">
                  <h3 className={`text-sm font-medium ${
                    index === currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground hidden md:block">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    index < currentStep ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          {/* Step Content */}
          <div className="mt-8">
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Select Document Type</h2>
                <p className="text-muted-foreground">
                  Choose the type of document that best fits your needs
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {documentTypes.map((type) => (
                    <div
                      key={type.value}
                      onClick={() => setDocumentData({...documentData, type: type.value})}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        documentData.type === type.value
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:bg-accent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-md ${
                          documentData.type === type.value
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-medium">{type.label}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {type.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Basic Information</h2>
                <p className="text-muted-foreground">
                  Provide essential details about your document
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Document Title</Label>
                      <Input
                        id="title"
                        value={documentData.title}
                        onChange={(e) => setDocumentData({...documentData, title: e.target.value})}
                        placeholder="e.g., Customer Onboarding Process"
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={documentData.description}
                        onChange={(e) => setDocumentData({...documentData, description: e.target.value})}
                        placeholder="Brief description of what this document covers"
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <select
                        id="category"
                        value={documentData.category}
                        onChange={(e) => setDocumentData({...documentData, category: e.target.value})}
                        className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                      >
                        <option value="">Select a category</option>
                        {categories.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <Label>Tags</Label>
                      <div className="flex gap-2 mt-1">
                        <Input
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                          placeholder="Add tags..."
                          className="flex-1"
                        />
                        <Button onClick={addTag} variant="outline">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {documentData.tags.map((tag) => (
                          <span
                            key={tag}
                            className="flex items-center gap-1 px-2 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                          >
                            {tag}
                            <button
                              onClick={() => removeTag(tag)}
                              className="hover:text-foreground"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Document Content</h2>
                <p className="text-muted-foreground">
                  Write or import your document content
                </p>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                      id="content"
                      value={documentData.content}
                      onChange={(e) => setDocumentData({...documentData, content: e.target.value})}
                      placeholder="Start writing your document content here...&#10;&#10;You can use markdown formatting:&#10;- Headers: # for H1, ## for H2, ### for H3&#10;- Lists: - for bullet points&#10;- Bold: **bold text**&#10;- Italic: *italic text*"
                      className="mt-1 min-h-[300px]"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <HelpCircle className="h-4 w-4" />
                      <span>Tip: You can use markdown formatting for rich text</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Import from File
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Review & Publish</h2>
                <p className="text-muted-foreground">
                  Review your document details and choose publishing options
                </p>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <FileText className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{documentData.title || 'Untitled Document'}</h3>
                          <p className="text-muted-foreground mt-1">
                            {documentData.description || 'No description provided'}
                          </p>
                          
                          <div className="flex flex-wrap items-center gap-4 mt-4">
                            <div className="flex items-center gap-2 text-sm">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span>You (Document Owner)</span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{new Date().toLocaleDateString()}</span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>Draft</span>
                            </div>
                          </div>
                          
                          {documentData.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-4">
                              {documentData.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <select
                          value={documentData.status}
                          onChange={(e) => setDocumentData({...documentData, status: e.target.value as any})}
                          className="px-3 py-2 border border-input rounded-md bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                        >
                          <option value="draft">Save as Draft</option>
                          <option value="review">Submit for Review</option>
                          <option value="published">Publish Immediately</option>
                        </select>
                        
                        <div className="text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <AlertCircle className="h-4 w-4" />
                            {documentData.status === 'draft' && 'Will be saved as a draft'}
                            {documentData.status === 'review' && 'Will be sent for review'}
                            {documentData.status === 'published' && 'Will be published immediately'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2">Document Preview</h4>
                      <div className="text-sm prose max-w-none">
                        {documentData.content ? (
                          <div className="whitespace-pre-line">{documentData.content}</div>
                        ) : (
                          <p className="text-muted-foreground italic">No content has been added yet</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg dark:bg-blue-900/20 dark:border-blue-800">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <h4 className="font-medium text-blue-800 dark:text-blue-200">Ready to Create</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Click "Create Document" to finalize and {documentData.status === 'published' ? 'publish' : 
                      documentData.status === 'review' ? 'submit for review' : 'save'} your document.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}