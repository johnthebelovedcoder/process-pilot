"use client"

import * as React from "react"
import { 
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  MiniMap,
  NodeProps,
  Node,
  Edge,
  Connection,
  Position
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Play, User, Database, Settings, ArrowRight, Activity } from 'lucide-react'
import { cn } from "@/lib/utils"

// Custom node types
const nodeTypes = {
  start: StartNode,
  end: EndNode,
  task: TaskNode,
  gateway: GatewayNode,
  subprocess: SubprocessNode,
}

// Start Node Component
function StartNode({ data }: NodeProps) {
  return (
    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
      <Play size={20} fill="white" />
    </div>
  )
}

// End Node Component
function EndNode({ data }: NodeProps) {
  return (
    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white border-4 border-red-700">
      <div className="w-6 h-6 bg-white rounded-full"></div>
    </div>
  )
}

// Task Node Component
function TaskNode({ data }: NodeProps) {
  return (
    <div className="px-4 py-2 bg-white border-2 border-blue-500 rounded shadow">
      <div className="flex items-center gap-2">
        {data.icon === 'user' && <User size={16} className="text-blue-500" />}
        {data.icon === 'database' && <Database size={16} className="text-blue-500" />}
        {data.icon === 'settings' && <Settings size={16} className="text-blue-500" />}
        <div>
          <div className="font-medium text-sm">{data.label}</div>
          {data.description && (
            <div className="text-xs text-muted-foreground">{data.description}</div>
          )}
        </div>
      </div>
    </div>
  )
}

// Gateway Node Component
function GatewayNode({ data }: NodeProps) {
  return (
    <div className="w-12 h-12 bg-yellow-100 border-2 border-yellow-500 transform rotate-45 flex items-center justify-center">
      <div className="transform -rotate-45">
        <ArrowRight size={20} className="text-yellow-700" />
      </div>
    </div>
  )
}

// Subprocess Node Component
function SubprocessNode({ data }: NodeProps) {
  return (
    <div className="px-4 py-2 bg-purple-100 border-2 border-purple-500 rounded shadow">
      <div className="font-medium text-sm text-purple-800">{data.label}</div>
      {data.description && (
        <div className="text-xs text-purple-600">{data.description}</div>
      )}
    </div>
  )
}

interface BPMNDiagramProps {
  initialNodes?: Node[]
  initialEdges?: Edge[]
  className?: string
  height?: string | number
}

const BPMNDiagram = React.forwardRef<HTMLDivElement, BPMNDiagramProps>(
  ({ initialNodes = [], initialEdges = [], className, height = "400px" }, ref) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

    const onConnect = (params: Connection) => {
      setEdges((eds) => addEdge(params, eds))
    }

    return (
      <div ref={ref} className={cn("w-full border rounded-lg", className)} style={{ height }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Controls />
          <MiniMap />
          <Background gap={12} size={1} />
        </ReactFlow>
      </div>
    )
  }
)

BPMNDiagram.displayName = "BPMNDiagram"

export { BPMNDiagram }