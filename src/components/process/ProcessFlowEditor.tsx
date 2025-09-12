"use client"

import * as React from "react"
import { 
  Node, 
  Edge, 
  NodeTypes,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  addEdge,
  Connection
} from '@xyflow/react'
import { BPMNDiagram } from './BPMNDiagram'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Play, User, Database, Settings, Plus, Trash2 } from 'lucide-react'

interface ProcessFlowEditorProps {
  initialNodes?: Node[]
  initialEdges?: Edge[]
  onSave?: (nodes: Node[], edges: Edge[]) => void
}

const ProcessFlowEditor = React.forwardRef<HTMLDivElement, ProcessFlowEditorProps>(
  ({ initialNodes = [], initialEdges = [], onSave }, ref) => {
    const [nodes, setNodes] = React.useState<Node[]>(initialNodes)
    const [edges, setEdges] = React.useState<Edge[]>(initialEdges)
    const [selectedTool, setSelectedTool] = React.useState<string | null>(null)

    const handleAddNode = (type: string, data: any) => {
      const newNode: Node = {
        id: `node-${Date.now()}`,
        type,
        position: { x: Math.random() * 300, y: Math.random() * 300 },
        data,
      }
      
      setNodes((nds) => [...nds, newNode])
    }

    const handleDeleteSelected = () => {
      // In a real implementation, this would delete selected nodes/edges
      console.log("Delete selected nodes/edges")
    }

    const handleSave = () => {
      if (onSave) {
        onSave(nodes, edges)
      }
    }

    const tools = [
      { id: 'start', label: 'Start', icon: Play, color: 'bg-green-500' },
      { id: 'end', label: 'End', icon: Play, color: 'bg-red-500' },
      { id: 'task', label: 'Task', icon: User, color: 'bg-blue-500' },
      { id: 'gateway', label: 'Gateway', icon: Plus, color: 'bg-yellow-500' },
      { id: 'subprocess', label: 'Subprocess', icon: Settings, color: 'bg-purple-500' },
    ]

    return (
      <div ref={ref} className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Process Flow Editor</h2>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDeleteSelected}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
            <Button onClick={handleSave}>
              Save Process
            </Button>
          </div>
        </div>
        
        <div className="flex flex-1 gap-4">
          {/* Toolbar */}
          <Card className="w-64">
            <CardHeader>
              <CardTitle>Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {tools.map((tool) => {
                const Icon = tool.icon
                return (
                  <Button
                    key={tool.id}
                    variant={selectedTool === tool.id ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => {
                      setSelectedTool(tool.id)
                      if (tool.id === 'task') {
                        handleAddNode('task', { 
                          label: 'New Task', 
                          description: 'Task description',
                          icon: 'user'
                        })
                      } else if (tool.id === 'start') {
                        handleAddNode('start', {})
                      } else if (tool.id === 'end') {
                        handleAddNode('end', {})
                      } else if (tool.id === 'gateway') {
                        handleAddNode('gateway', {})
                      } else if (tool.id === 'subprocess') {
                        handleAddNode('subprocess', { 
                          label: 'Subprocess', 
                          description: 'Subprocess description'
                        })
                      }
                    }}
                  >
                    <div className={`w-4 h-4 rounded-full ${tool.color} mr-2`} />
                    {tool.label}
                  </Button>
                )
              })}
            </CardContent>
          </Card>
          
          {/* Diagram Area */}
          <div className="flex-1">
            <BPMNDiagram 
              initialNodes={nodes} 
              initialEdges={edges} 
              height="100%" 
            />
          </div>
        </div>
      </div>
    )
  }
)

ProcessFlowEditor.displayName = "ProcessFlowEditor"

export { ProcessFlowEditor }