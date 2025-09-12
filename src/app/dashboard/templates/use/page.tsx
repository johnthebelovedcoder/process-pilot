"use client"

import * as React from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  ChevronLeft, 
  ChevronRight, 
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
  Plus,
  Trash2,
  Save,
  Eye
} from "lucide-react"
import { ProcessFlow } from "@/components/process/ProcessFlow"
import { ProcessFlowEditor } from "@/components/process/ProcessFlowEditor"

// Define types
interface ProcessTemplate {
  id: string
  name: string
  category: string
  description: string
  steps: number
  avgTime: string
  difficulty: string
  rating: number
  uses: number
  tags: string[]
  featured: boolean
  lastUpdated: string
  systems: string[]
  integrationComplexity: string
  crossSystemPaths: number
  dataFlow: Array<{ from: string; to: string; type: string }>
}

interface ProcessNode {
  id: string
  type: "start" | "end" | "task" | "gateway" | "subprocess"
  position: { x: number; y: number }
  data: {
    label?: string
    description?: string
    icon?: string
  }
}

interface ProcessEdge {
  id: string
  source: string
  target: string
}

// Mock template data (in a real app, this would come from an API)
const mockTemplates: ProcessTemplate[] = [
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
    lastUpdated: '2024-01-15',
    systems: ['SAP ERP', 'ServiceNow', 'Slack'],
    integrationComplexity: 'Medium',
    crossSystemPaths: 3,
    dataFlow: [
      { from: 'SAP ERP', to: 'ServiceNow', type: 'approval' },
      { from: 'ServiceNow', to: 'Slack', type: 'notification' },
      { from: 'ServiceNow', to: 'SAP ERP', type: 'update' }
    ]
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
    lastUpdated: '2024-01-10',
    systems: ['Workday HCM', 'Slack', 'Google Workspace', 'ServiceNow'],
    integrationComplexity: 'High',
    crossSystemPaths: 6,
    dataFlow: [
      { from: 'Workday HCM', to: 'Slack', type: 'notification' },
      { from: 'Slack', to: 'Google Workspace', type: 'provisioning' },
      { from: 'Google Workspace', to: 'ServiceNow', type: 'ticket' },
      { from: 'ServiceNow', to: 'Workday HCM', type: 'update' },
      { from: 'Workday HCM', to: 'ServiceNow', type: 'ticket' },
      { from: 'ServiceNow', to: 'Slack', type: 'notification' }
    ]
  }
]

// Mock process flow data
const mockProcessFlow: { nodes: ProcessNode[], edges: ProcessEdge[] } = {
  nodes: [
    {
      id: "1",
      type: "start",
      position: { x: 50, y: 150 },
      data: {}
    },
    {
      id: "2",
      type: "task",
      position: { x: 200, y: 150 },
      data: { 
        label: "Receive Invoice", 
        description: "Accounts Payable",
        icon: "user"
      }
    },
    {
      id: "3",
      type: "gateway",
      position: { x: 350, y: 150 },
      data: {}
    },
    {
      id: "4",
      type: "task",
      position: { x: 500, y: 100 },
      data: { 
        label: "Approve Invoice", 
        description: "Manager Approval",
        icon: "user"
      }
    },
    {
      id: "5",
      type: "task",
      position: { x: 500, y: 200 },
      data: { 
        label: "Process Payment", 
        description: "Accounts Payable",
        icon: "settings"
      }
    },
    {
      id: "6",
      type: "end",
      position: { x: 650, y: 150 },
      data: {}
    }
  ],
  edges: [
    { id: "e1-2", source: "1", target: "2" },
    { id: "e2-3", source: "2", target: "3" },
    { id: "e3-4", source: "3", target: "4" },
    { id: "e3-5", source: "3", target: "5" },
    { id: "e4-6", source: "4", target: "6" },
    { id: "e5-6", source: "5", target: "6" }
  ]
}

export default function UseTemplatePage() {
  const navigate = useNavigate()
  const searchParams = useSearchParams()
  const templateId = searchParams?.get('template') || ''
  
  // Find the template based on ID
  const template = mockTemplates.find(t => t.id === templateId) || mockTemplates[0]
  
  // State for the multi-step form
  const [currentStep, setCurrentStep] = React.useState(0)
  const [processName, setProcessName] = React.useState(template.name)
  const [processDescription, setProcessDescription] = React.useState(template.description)
  const [selectedSystems, setSelectedSystems] = React.useState<string[]>(template.systems)
  const [nodes, setNodes] = React.useState<ProcessNode[]>(mockProcessFlow.nodes)
  const [edges, setEdges] = React.useState<ProcessEdge[]>(mockProcessFlow.edges)
  const [isDeploying, setIsDeploying] = React.useState(false)
  const [deploymentStatus, setDeploymentStatus] = React.useState<"idle" | "deploying" | "success" | "error">("idle")
  
  // Steps for the wizard
  const steps = [
    { id: 'details', name: 'Process Details', description: 'Name and describe your process' },
    { id: 'systems', name: 'System Integration', description: 'Select connected systems' },
    { id: 'flow', name: 'Process Flow', description: 'Customize the workflow' },
    { id: 'review', name: 'Review & Deploy', description: 'Confirm and deploy your process' }
  ]
  
  // Handle saving the process flow
  const handleSaveFlow = (newNodes: ProcessNode[], newEdges: ProcessEdge[]) => {
    setNodes(newNodes)
    setEdges(newEdges)
  }
  
  // Handle deploying the process
  const handleDeploy = () => {
    setIsDeploying(true)
    setDeploymentStatus("deploying")
    
    // Simulate deployment process
    setTimeout(() => {
      setIsDeploying(false)
      setDeploymentStatus("success")
      
      // Redirect to the process dashboard after success
      setTimeout(() => {
        router.push('/dashboard')
      }, 2000)
    }, 3000)
  }
  
  // Navigation functions
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Process creation complete - navigate to dashboard
      navigate('/dashboard')
    }
  }
  
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }
  
  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Process Details
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="processName" className="text-lg font-medium">Process Name</Label>
              <Input
                id="processName"
                value={processName}
                onChange={(e) => setProcessName(e.target.value)}
                className="mt-2"
                placeholder="Enter process name"
              />
            </div>
            
            <div>
              <Label htmlFor="processDescription" className="text-lg font-medium">Description</Label>
              <Textarea
                id="processDescription"
                value={processDescription}
                onChange={(e) => setProcessDescription(e.target.value)}
                className="mt-2"
                placeholder="Describe your process"
                rows={4}
              />
            </div>
            
            <div>
              <Label className="text-lg font-medium">Template Preview</Label>
              <Card className="mt-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {template.name}
                    {template.featured && <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Featured</span>}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{template.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Steps</p>
                      <p className="font-medium">{template.steps}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Average Time</p>
                      <p className="font-medium">{template.avgTime}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Difficulty</p>
                      <p className="font-medium">{template.difficulty}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                      <p className="font-medium">{template.rating}/5</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">Systems</p>
                    <div className="flex flex-wrap gap-2">
                      {template.systems.map((system, idx) => (
                        <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          {system}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )
        
      case 1: // System Integration
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Connected Systems</Label>
              <p className="text-muted-foreground mt-1">
                Select the systems that will be used in this process. The template includes the following systems:
              </p>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {template.systems.map((system, idx) => (
                  <div 
                    key={idx}
                    className={`p-4 border rounded-lg flex items-center justify-between ${
                      selectedSystems.includes(system) 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:bg-accent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Database className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{system}</p>
                        <p className="text-sm text-muted-foreground">Connected</p>
                      </div>
                    </div>
                    <Button
                      variant={selectedSystems.includes(system) ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        if (selectedSystems.includes(system)) {
                          setSelectedSystems(selectedSystems.filter(s => s !== system))
                        } else {
                          setSelectedSystems([...selectedSystems, system])
                        }
                      }}
                    >
                      {selectedSystems.includes(system) ? 'Selected' : 'Select'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <Label className="text-lg font-medium">Integration Complexity</Label>
              <div className="mt-2 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Medium complexity</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    template.integrationComplexity === 'Low' 
                      ? 'bg-green-100 text-green-800' 
                      : template.integrationComplexity === 'Medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {template.integrationComplexity}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  This process involves {template.crossSystemPaths} cross-system data flows.
                </p>
              </div>
            </div>
          </div>
        )
        
      case 2: // Process Flow
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Customize Process Flow</Label>
              <p className="text-muted-foreground mt-1">
                Modify the process flow to match your specific requirements. Drag and drop nodes to reposition them.
              </p>
            </div>
            
            <div className="h-[500px] border rounded-lg overflow-hidden">
              <ProcessFlowEditor 
                initialNodes={nodes} 
                initialEdges={edges} 
                onSave={handleSaveFlow}
              />
            </div>
            
            <div>
              <Label className="text-lg font-medium">Flow Preview</Label>
              <div className="h-64 border rounded-lg overflow-hidden mt-2">
                <ProcessFlow nodes={nodes} edges={edges} />
              </div>
            </div>
          </div>
        )
        
      case 3: // Review & Deploy
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Review Process Details</Label>
              <Card className="mt-2">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium mb-2">Process Information</h3>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Name</p>
                          <p className="font-medium">{processName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Description</p>
                          <p className="font-medium">{processDescription}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Steps</p>
                          <p className="font-medium">{nodes.filter(n => n.type === 'task').length} tasks</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Connected Systems</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedSystems.map((system, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                            {system}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="font-medium mb-2">Process Flow Preview</h3>
                    <div className="h-48 border rounded-lg overflow-hidden">
                      <ProcessFlow nodes={nodes} edges={edges} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Label className="text-lg font-medium">Deployment Options</Label>
              <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Play className="h-5 w-5 text-primary" />
                      Immediate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Deploy and start the process immediately
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Scheduled
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Deploy and schedule for later activation
                    </p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5" />
                      Test Mode
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Deploy in test mode for validation
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            {deploymentStatus === "deploying" && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />
                  <div>
                    <p className="font-medium text-blue-800">Deploying process...</p>
                    <p className="text-sm text-blue-600">This may take a few moments</p>
                  </div>
                </div>
              </div>
            )}
            
            {deploymentStatus === "success" && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">Process deployed successfully!</p>
                    <p className="text-sm text-green-600">Redirecting to dashboard...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )
        
      default:
        return null
    }
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Use Process Template</h1>
          <p className="text-muted-foreground mt-2">
            Customize and deploy the "{template.name}" template
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Templates
        </Button>
      </div>
      
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex flex-col items-center ${
              index < steps.length - 1 ? 'flex-1' : ''
            }`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                index <= currentStep 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {index < currentStep ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  index + 1
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`text-sm font-medium ${
                  index === currentStep ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {step.name}
                </p>
                <p className="text-xs text-muted-foreground hidden md:block">
                  {step.description}
                </p>
              </div>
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
      <Card>
        <CardHeader>
          <CardTitle>
            {steps[currentStep].name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>
      
      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        {currentStep < steps.length - 1 ? (
          <Button onClick={nextStep}>
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button 
            onClick={handleDeploy}
            disabled={isDeploying || deploymentStatus === "success"}
          >
            {isDeploying ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Deploying...
              </>
            ) : deploymentStatus === "success" ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Deployed
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Deploy Process
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}