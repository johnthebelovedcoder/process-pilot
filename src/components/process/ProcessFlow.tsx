"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  Play,
  User,
  Database,
  Settings,
  ArrowRight,
  Activity,
  Search,
  Upload,
  Brain,
  Workflow,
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
  Headphones
} from "lucide-react"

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

interface ProcessFlowProps {
  nodes?: ProcessNode[]
  edges?: ProcessEdge[]
  className?: string
  height?: string | number
}

const ProcessFlow = React.forwardRef<HTMLDivElement, ProcessFlowProps>(
  ({ 
    nodes = [], 
    edges = [], 
    className, 
    height = "400px" 
  }, ref) => {
    // Default nodes if none provided
    const defaultNodes: ProcessNode[] = [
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
          label: "Create Account", 
          description: "Salesforce CRM",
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
          label: "Send Welcome Email", 
          description: "Slack",
          icon: "user"
        }
      },
      {
        id: "5",
        type: "task",
        position: { x: 500, y: 200 },
        data: { 
          label: "Schedule Onboarding", 
          description: "ServiceNow",
          icon: "settings"
        }
      },
      {
        id: "6",
        type: "end",
        position: { x: 650, y: 150 },
        data: {}
      }
    ]

    // Default edges if none provided
    const defaultEdges: ProcessEdge[] = [
      { id: "e1-2", source: "1", target: "2" },
      { id: "e2-3", source: "2", target: "3" },
      { id: "e3-4", source: "3", target: "4" },
      { id: "e3-5", source: "3", target: "5" },
      { id: "e4-6", source: "4", target: "6" },
      { id: "e5-6", source: "5", target: "6" }
    ]

    const actualNodes = nodes.length > 0 ? nodes : defaultNodes
    const actualEdges = edges.length > 0 ? edges : defaultEdges

    // Get node icon
    const getNodeIcon = (iconType: string) => {
      switch (iconType) {
        case "user":
          return <User className="h-4 w-4" />
        case "database":
          return <Database className="h-4 w-4" />
        case "settings":
          return <Settings className="h-4 w-4" />
        default:
          return <Activity className="h-4 w-4" />
      }
    }

    // Get node color
    const getNodeColor = (nodeType: string) => {
      switch (nodeType) {
        case "start":
          return "bg-green-500"
        case "end":
          return "bg-red-500"
        case "task":
          return "bg-blue-500"
        case "gateway":
          return "bg-yellow-500"
        case "subprocess":
          return "bg-purple-500"
        default:
          return "bg-gray-500"
      }
    }

    return (
      <div ref={ref} className={className} style={{ height }}>
        <div className="relative w-full h-full bg-muted/50 rounded-lg border border-border overflow-hidden">
          {/* Render nodes */}
          {actualNodes.map((node) => (
            <div
              key={node.id}
              className="absolute flex flex-col items-center"
              style={{
                left: `${node.position.x}px`,
                top: `${node.position.y}px`,
                transform: "translate(-50%, -50%)"
              }}
            >
              {/* Node */}
              {node.type === "start" && (
                <div className={`w-12 h-12 ${getNodeColor(node.type)} rounded-full flex items-center justify-center text-white`}>
                  <Play size={20} fill="white" />
                </div>
              )}
              
              {node.type === "end" && (
                <div className={`w-12 h-12 ${getNodeColor(node.type)} rounded-full flex items-center justify-center text-white border-4 border-red-700`}>
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
              )}
              
              {node.type === "task" && (
                <div className="px-4 py-2 bg-white border-2 border-blue-500 rounded shadow min-w-[120px]">
                  <div className="flex items-center gap-2 mb-1">
                    {node.data.icon && getNodeIcon(node.data.icon)}
                    <div>
                      <div className="font-medium text-sm">{node.data.label}</div>
                      {node.data.description && (
                        <div className="text-xs text-muted-foreground">{node.data.description}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              {node.type === "gateway" && (
                <div className="w-12 h-12 bg-yellow-100 border-2 border-yellow-500 transform rotate-45 flex items-center justify-center">
                  <div className="transform -rotate-45">
                    <ArrowRight size={20} className="text-yellow-700" />
                  </div>
                </div>
              )}
              
              {node.type === "subprocess" && (
                <div className="px-4 py-2 bg-purple-100 border-2 border-purple-500 rounded shadow min-w-[120px]">
                  <div className="font-medium text-sm text-purple-800">{node.data.label}</div>
                  {node.data.description && (
                    <div className="text-xs text-purple-600">{node.data.description}</div>
                  )}
                </div>
              )}
              
              {/* Node label */}
              <div className="mt-2 text-xs text-center max-w-[150px]">
                {node.data.label}
              </div>
            </div>
          ))}
          
          {/* Render edges */}
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {actualEdges.map((edge) => {
              const sourceNode = actualNodes.find(n => n.id === edge.source)
              const targetNode = actualNodes.find(n => n.id === edge.target)
              
              if (!sourceNode || !targetNode) return null
              
              return (
                <line
                  key={edge.id}
                  x1={sourceNode.position.x}
                  y1={sourceNode.position.y}
                  x2={targetNode.position.x}
                  y2={targetNode.position.y}
                  stroke="#94a3b8"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              )
            })}
            
            {/* Arrowhead marker */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill="#94a3b8"
                />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    )
  }
)

ProcessFlow.displayName = "ProcessFlow"

export { ProcessFlow }