'use client'

import { useState, useRef, lazy, Suspense } from 'react'
import { 
  FileText, 
  Save,
  X,
  CircleAlert,
  CircleCheck,
  Eye,
  Settings,
  Tag,
  User,
  Calendar,
  Clock,
  Users,
  Zap,
  History,
  Share2,
  Plus,
  Trash2,
  ChevronLeft,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image,
  Video,
  Mic,
  Monitor,
  Quote,
  Code,
  Table,
  Undo,
  Redo,
  Palette,
  Wand2,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Label } from '@/components/ui/Label'
import { Select } from '@/components/ui/Select'
import { Switch } from '@/components/ui/Switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import AIAssistant from '@/components/process/AIAssistant'

// Lazy load ReactQuill to avoid SSR issues
const ReactQuill = lazy(() => import('react-quill'))
import 'react-quill/dist/quill.snow.css'

export default function DocumentationEditPage() {
  const navigate = useNavigate()
  const params = useParams()
  const documentId = params.id as string
  
  // Document data state
  const [documentData, setDocumentData] = useState({
    title: 'Customer Onboarding Process',
    description: 'Standard operating procedure for onboarding new customers from initial contact to active user status',
    content: `<h1>Customer Onboarding Process</h1>
<h2>Document Information</h2>
<p><strong>Document ID:</strong> SOP-001<br>
<strong>Version:</strong> 2.1.0<br>
<strong>Effective Date:</strong> June 20, 2023<br>
<strong>Author:</strong> Sarah Johnson, Process Analyst<br>
<strong>Review Date:</strong> December 20, 2023<br>
<strong>Approval Status:</strong> Approved</p>
<h2>Purpose</h2>
<p>This Standard Operating Procedure (SOP) establishes the standardized process for onboarding new customers. The objective is to ensure consistent delivery of service, maintain compliance with regulatory requirements, and optimize customer satisfaction during the onboarding journey.</p>
<h2>Scope</h2>
<p>This procedure applies to all customer-facing personnel involved in the onboarding process, including Sales, Customer Success, Implementation, and Support teams.</p>`,
    category: 'Standard Operating Procedure',
    status: 'approved',
    version: '2.1.0',
    effectiveDate: '2023-06-20',
    reviewDate: '2023-12-20',
    approvalStatus: 'approved',
    tags: ['Customer Success', 'Onboarding', 'Sales', 'SOP'],
    contributors: [
      { id: '1', name: 'Sarah Johnson', role: 'Process Analyst', avatar: '' },
      { id: '2', name: 'Michael Chen', role: 'Sales Director', avatar: '' },
      { id: '3', name: 'Emma Rodriguez', role: 'Customer Success Manager', avatar: '' }
    ]
  })
  
  const [newTag, setNewTag] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [activeTab, setActiveTab] = useState('editor')
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([])
  const [showAiSuggestions, setShowAiSuggestions] = useState(false)

  // Add a tag to the document
  const addTag = () => {
    if (newTag.trim() && !documentData.tags.includes(newTag.trim())) {
      setDocumentData({
        ...documentData,
        tags: [...documentData.tags, newTag.trim()]
      })
      setNewTag('')
      setHasUnsavedChanges(true)
    }
  }

  // Remove a tag from the document
  const removeTag = (tagToRemove: string) => {
    setDocumentData({
      ...documentData,
      tags: documentData.tags.filter(tag => tag !== tagToRemove)
    })
    setHasUnsavedChanges(true)
  }

  // Validate the form
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!documentData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (documentData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters long'
    }
    
    if (!documentData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (documentData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters long'
    }
    
    if (!documentData.content.trim()) {
      newErrors.content = 'Content is required'
    } else if (documentData.content.length < 20) {
      newErrors.content = 'Content must be at least 20 characters long'
    }
    
    if (!documentData.version.trim()) {
      newErrors.version = 'Version is required'
    } else if (!/^(\d+)\.(\d+)\.(\d+)$/.test(documentData.version)) {
      newErrors.version = 'Version must be in format X.Y.Z (e.g., 1.0.0)'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle saving the document
  const handleSave = () => {
    if (!validateForm()) {
      return
    }
    
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      setHasUnsavedChanges(false)
      console.log('Document saved:', documentData)
      // Show success message
      alert('Document saved successfully!')
    }, 1500)
  }

  // Handle saving and closing
  const handleSaveAndClose = () => {
    if (!validateForm()) {
      return
    }
    
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      setHasUnsavedChanges(false)
      console.log('Document saved:', documentData)
      // Show success message
      alert('Document saved successfully!')
      // Navigate back to document view
      navigate(`/dashboard/documentation/${documentId}`)
    }, 1500)
  }

  // Handle discarding changes
  const handleDiscardChanges = () => {
    if (hasUnsavedChanges && window.confirm('Are you sure you want to discard your changes? All unsaved changes will be lost.')) {
      // Reset to original data (in a real app, this would come from the API)
      setDocumentData({
        title: 'Customer Onboarding Process',
        description: 'Standard operating procedure for onboarding new customers from initial contact to active user status',
        content: `<h1>Customer Onboarding Process</h1>
<h2>Document Information</h2>
<p><strong>Document ID:</strong> SOP-001<br>
<strong>Version:</strong> 2.1.0<br>
<strong>Effective Date:</strong> June 20, 2023<br>
<strong>Author:</strong> Sarah Johnson, Process Analyst<br>
<strong>Review Date:</strong> December 20, 2023<br>
<strong>Approval Status:</strong> Approved</p>
<h2>Purpose</h2>
<p>This Standard Operating Procedure (SOP) establishes the standardized process for onboarding new customers. The objective is to ensure consistent delivery of service, maintain compliance with regulatory requirements, and optimize customer satisfaction during the onboarding journey.</p>
<h2>Scope</h2>
<p>This procedure applies to all customer-facing personnel involved in the onboarding process, including Sales, Customer Success, Implementation, and Support teams.</p>`,
        category: 'Standard Operating Procedure',
        status: 'approved',
        version: '2.1.0',
        effectiveDate: '2023-06-20',
        reviewDate: '2023-12-20',
        approvalStatus: 'approved',
        tags: ['Customer Success', 'Onboarding', 'Sales', 'SOP'],
        contributors: [
          { id: '1', name: 'Sarah Johnson', role: 'Process Analyst', avatar: '' },
          { id: '2', name: 'Michael Chen', role: 'Sales Director', avatar: '' },
          { id: '3', name: 'Emma Rodriguez', role: 'Customer Success Manager', avatar: '' }
        ]
      })
      setHasUnsavedChanges(false)
      setErrors({})
      setNewTag('')
    }
  }

  // Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setDocumentData({
      ...documentData,
      [field]: value
    })
    setHasUnsavedChanges(true)
    
    // Clear error for this field if it exists
    if (errors[field]) {
      const newErrors = { ...errors }
      delete newErrors[field]
      setErrors(newErrors)
    }
  }

  // Handle AI suggestions
  const generateAiSuggestions = () => {
    // Simulate AI suggestions
    setAiSuggestions([
      "Consider adding a section on customer onboarding metrics and KPIs",
      "You might want to include a troubleshooting guide for common onboarding issues",
      "Adding a checklist for each phase could improve usability"
    ])
    setShowAiSuggestions(true)
  }

  // Apply AI suggestion
  const applyAiSuggestion = (suggestion: string) => {
    // In a real app, this would modify the content based on the suggestion
    console.log('Applying suggestion:', suggestion)
    setShowAiSuggestions(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <div className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <RouterLink 
                to={`/dashboard/documentation/${documentId}`} 
                className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
                <span className="font-medium">Back to Document</span>
              </RouterLink>
              <div>
                <h1 className="text-xl font-bold">Editing Document</h1>
                <p className="text-sm text-muted-foreground">Make changes to your documentation</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              {hasUnsavedChanges && (
                <span className="flex items-center gap-1 px-3 py-1.5 text-sm bg-yellow-100 text-yellow-800 rounded-full dark:bg-yellow-900/30 dark:text-yellow-400">
                  <CircleAlert className="h-4 w-4" />
                  <span>Unsaved changes</span>
                </span>
              )}
              
              <Button 
                variant="outline" 
                onClick={handleDiscardChanges}
                disabled={!hasUnsavedChanges}
                className="gap-2"
              >
                <X className="h-4 w-4" />
                <span>Discard</span>
              </Button>
              
              <Button 
                onClick={handleSave}
                disabled={isSaving || !hasUnsavedChanges}
                className="gap-2"
              >
                {isSaving ? (
                  <>
                    <Save className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </>
                )}
              </Button>
              
              <Button 
                onClick={handleSaveAndClose}
                disabled={isSaving}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                {isSaving ? (
                  <>
                    <Save className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <CircleCheck className="h-4 w-4" />
                    <span>Save & Close</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Editor Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Document Header Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Document Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-sm font-medium">Title</Label>
                  <Input
                    id="title"
                    value={documentData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter document title"
                    className={`mt-1 ${errors.title ? 'border-red-500' : ''}`}
                  />
                  {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
                </div>
                
                <div>
                  <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                  <Textarea
                    id="description"
                    value={documentData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter document description"
                    rows={3}
                    className={`mt-1 ${errors.description ? 'border-red-500' : ''}`}
                  />
                  {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category" className="text-sm font-medium">Category</Label>
                    <Select
                      id="category"
                      value={documentData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      options={[
                        { value: "Standard Operating Procedure", label: "Standard Operating Procedure" },
                        { value: "Process Documentation", label: "Process Documentation" },
                        { value: "Policy Document", label: "Policy Document" },
                        { value: "Functional Requirements", label: "Functional Requirements" },
                        { value: "Process Requirements", label: "Process Requirements" },
                        { value: "Business Requirements", label: "Business Requirements" }
                      ]}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="status" className="text-sm font-medium">Status</Label>
                    <Select
                      id="status"
                      value={documentData.status}
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      options={[
                        { value: "draft", label: "Draft" },
                        { value: "review", label: "In Review" },
                        { value: "approved", label: "Approved" },
                        { value: "archived", label: "Archived" }
                      ]}
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="version" className="text-sm font-medium">Version</Label>
                    <Input
                      id="version"
                      type="text"
                      value={documentData.version}
                      onChange={(e) => handleInputChange('version', e.target.value)}
                      placeholder="e.g., 1.0.0"
                      className={`mt-1 ${errors.version ? 'border-red-500' : ''}`}
                    />
                    {errors.version && <p className="text-sm text-red-500 mt-1">{errors.version}</p>}
                  </div>
                  
                  <div>
                    <Label htmlFor="effectiveDate" className="text-sm font-medium">Effective Date</Label>
                    <Input
                      id="effectiveDate"
                      type="date"
                      value="2023-06-20"
                      onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="reviewDate" className="text-sm font-medium">Review Date</Label>
                    <Input
                      id="reviewDate"
                      type="date"
                      value="2023-12-20"
                      onChange={(e) => handleInputChange('reviewDate', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="approvalStatus" className="text-sm font-medium">Approval Status</Label>
                    <Select
                      id="approvalStatus"
                      value="approved"
                      onChange={(e) => handleInputChange('approvalStatus', e.target.value)}
                      options={[
                        { value: "pending", label: "Pending" },
                        { value: "approved", label: "Approved" },
                        { value: "rejected", label: "Rejected" }
                      ]}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Content Editor Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Document Content
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={generateAiSuggestions}
                      className="gap-2"
                    >
                      <Wand2 className="h-4 w-4" />
                      <span>AI Suggestions</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <div className="border-b px-6">
                    <TabsList>
                      <TabsTrigger value="editor">Editor</TabsTrigger>
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                    </TabsList>
                  </div>
                  
                  <TabsContent value="editor" className="mt-0 p-0">
                    {/* Rich Text Editor */}
                    <div className="border-b">
                      {/* Toolbar */}
                      <div className="bg-muted p-3 flex flex-wrap gap-1 border-b">
                        <div className="flex items-center gap-1">
                          <select 
                            className="text-sm p-2 rounded border border-input bg-background focus:ring-2 focus:ring-ring"
                            onChange={(e) => {
                              // Handle heading changes
                              const quill = document.querySelector('.ql-editor') as any;
                              if (quill) {
                                const selection = quill.getSelection();
                                if (selection) {
                                  const value = e.target.value;
                                  if (value === 'normal') {
                                    quill.formatLine(selection.index, selection.length, 'header', false);
                                  } else {
                                    quill.formatLine(selection.index, selection.length, 'header', parseInt(value));
                                  }
                                }
                              }
                            }}
                          >
                            <option value="normal">Normal</option>
                            <option value="1">Heading 1</option>
                            <option value="2">Heading 2</option>
                            <option value="3">Heading 3</option>
                          </select>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Bold">
                            <Bold className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Italic">
                            <Italic className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Underline">
                            <Underline className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Strikethrough">
                            <Strikethrough className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Bullet List">
                            <List className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Numbered List">
                            <ListOrdered className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Align Left">
                            <AlignLeft className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Align Center">
                            <AlignCenter className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Align Right">
                            <AlignRight className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Link">
                            <LinkIcon className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Image">
                            <Image className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Video">
                            <Video className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Code Block">
                            <Code className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Quote">
                            <Quote className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Table">
                            <Table className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <div className="w-px bg-border mx-1 h-6"></div>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Undo">
                            <Undo className="h-4 w-4" />
                          </button>
                          <button className="p-2 rounded hover:bg-accent transition-colors" title="Redo">
                            <Redo className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Editor */}
                      <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading editor...</div>}>
                        <ReactQuill
                          value={documentData.content}
                          onChange={(value) => handleInputChange('content', value)}
                          modules={{
                            toolbar: false // We're using our custom toolbar
                          }}
                          className="bg-background min-h-[400px]"
                          theme="snow"
                        />
                      </Suspense>
                    </div>
                    
                    {errors.content && <p className="text-sm text-red-500 p-4">{errors.content}</p>}
                  </TabsContent>
                  
                  <TabsContent value="preview" className="mt-0 p-6">
                    <div className="prose max-w-none dark:prose-invert">
                      <div dangerouslySetInnerHTML={{ __html: documentData.content }} />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Assistant */}
            <AIAssistant />
            
            {/* Tags Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary" />
                  Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Add tags..."
                  />
                  <Button 
                    onClick={addTag}
                    size="icon"
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-4">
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
              </CardContent>
            </Card>
            
            {/* Contributors Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Contributors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documentData.contributors.map((contributor) => (
                    <div key={contributor.id} className="flex items-center justify-between gap-3 p-2 hover:bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium text-sm">
                          {contributor.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{contributor.name}</p>
                          <p className="text-xs text-muted-foreground">{contributor.role}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setDocumentData({
                            ...documentData,
                            contributors: documentData.contributors.filter(c => c.id !== contributor.id)
                          });
                          setHasUnsavedChanges(true);
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  
                  <div className="pt-2">
                    <Button variant="outline" className="w-full gap-2">
                      <User className="h-4 w-4" />
                      <span>Add Contributor</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Actions Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <History className="h-4 w-4" />
                    <span>Version History</span>
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Share2 className="h-4 w-4" />
                    <span>Share Document</span>
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                    <span>Delete Document</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* AI Suggestions Modal */}
      {showAiSuggestions && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-primary" />
                  AI Suggestions
                </h3>
                <button 
                  onClick={() => setShowAiSuggestions(false)}
                  className="p-1 hover:bg-accent rounded-md"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <p className="text-muted-foreground mb-4">
                Here are some suggestions to improve your documentation:
              </p>
              
              <div className="space-y-3">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <p className="text-sm">{suggestion}</p>
                    <div className="flex justify-end mt-3">
                      <Button 
                        size="sm" 
                        onClick={() => applyAiSuggestion(suggestion)}
                        className="gap-1"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Apply</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center mt-6">
                <Button 
                  variant="outline" 
                  onClick={generateAiSuggestions}
                  className="gap-2"
                >
                  <Wand2 className="h-4 w-4" />
                  <span>Generate More</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}