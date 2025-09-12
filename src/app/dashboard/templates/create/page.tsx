"use client"

import * as React from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  ChevronLeft, 
  Plus, 
  Play, 
  User, 
  Database, 
  Settings, 
  ArrowRight, 
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  FileText,
  BarChart3,
  PieChart,
  DollarSign,
  Package,
  ShoppingCart,
  UserCheck,
  Briefcase,
  Building,
  CreditCard,
  MoreHorizontal,
  Download,
  RefreshCw,
  GitBranch,
  Code,
  Layers,
  Cpu,
  HardDrive,
  Globe,
  Lock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Info,
  FileCode,
  Terminal,
  Settings as SettingsIcon,
  Mic,
  Headphones,
  Trash2,
  Save,
  Eye
} from "lucide-react"
import { ProcessFlowEditor } from "@/components/process/ProcessFlowEditor"

export default function CreateTemplatePage() {
  const navigate = useNavigate()
  
  // State for the multi-step form
  const [currentStep, setCurrentStep] = React.useState(0)
  const [templateName, setTemplateName] = React.useState('')
  const [templateDescription, setTemplateDescription] = React.useState('')
  const [templateCategory, setTemplateCategory] = React.useState('')
  const [templateTags, setTemplateTags] = React.useState('')
  const [templateDifficulty, setTemplateDifficulty] = React.useState('medium')
  const [templateContent, setTemplateContent] = React.useState('')
  const [isCreating, setIsCreating] = React.useState(false)
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)
    
    // Simulate template creation
    setTimeout(() => {
      setIsCreating(false)
      // Navigate to templates page after creation
      navigate('/dashboard/templates')
    }, 2000)
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Create New Template</h1>
          <p className="text-muted-foreground mt-2">
            Design a new process template from scratch
          </p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Templates
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template Details */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Template Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="templateName">Template Name</Label>
                <Input
                  id="templateName"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="mt-1"
                  placeholder="Enter template name"
                />
              </div>
              
              <div>
                <Label htmlFor="templateDescription">Description</Label>
                <Textarea
                  id="templateDescription"
                  value={templateDescription}
                  onChange={(e) => setTemplateDescription(e.target.value)}
                  className="mt-1"
                  placeholder="Describe your template"
                  rows={4}
                />
              </div>
              
              <div>
                <Label htmlFor="templateCategory">Category</Label>
                <select
                  id="templateCategory"
                  value={templateCategory}
                  onChange={(e) => setTemplateCategory(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background focus:ring-2 focus:ring-ring focus:border-ring"
                >
                  <option value="finance">Finance</option>
                  <option value="hr">Human Resources</option>
                  <option value="operations">Operations</option>
                  <option value="sales">Sales & Marketing</option>
                  <option value="it">IT & Technology</option>
                </select>
              </div>
              
              <div>
                <Label>Tags</Label>
                <div className="mt-1 flex flex-wrap gap-2">
                  {['Finance', 'HR', 'Approval', 'Automation', 'Customer Service', 'Sales'].map((tag) => (
                    <span 
                      key={tag} 
                      className="px-2 py-1 text-xs bg-muted text-foreground rounded-full cursor-pointer hover:bg-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Template Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Make Featured</p>
                  <p className="text-sm text-muted-foreground">Highlight this template</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    id="featuredToggle" 
                    className="sr-only"
                  />
                  <label 
                    htmlFor="featuredToggle" 
                    className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"
                  >
                    <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform"></div>
                  </label>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Public Template</p>
                  <p className="text-sm text-muted-foreground">Share with community</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    id="publicToggle" 
                    className="sr-only"
                  />
                  <label 
                    htmlFor="publicToggle" 
                    className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"
                  >
                    <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Process Flow Editor */}
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Process Flow Designer</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="h-[600px]">
                <ProcessFlowEditor />
              </div>
              
              <div className="mt-6 flex justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/dashboard/templates')}
                  disabled={isCreating}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateTemplate}
                  disabled={isCreating || !templateName}
                >
                  {isCreating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : creationStatus === "success" ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Created
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Template
                    </>
                  )}
                </Button>
              </div>
              
              {creationStatus === "creating" && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />
                    <div>
                      <p className="font-medium text-blue-800">Creating template...</p>
                      <p className="text-sm text-blue-600">This may take a few moments</p>
                    </div>
                  </div>
                </div>
              )}
              
              {creationStatus === "success" && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-800">Template created successfully!</p>
                      <p className="text-sm text-green-600">Redirecting to templates page...</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}