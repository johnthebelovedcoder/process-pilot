'use client'

import { useEffect, useRef, useState } from 'react'
import { BPMNProcess } from '@/lib/bpmn-generator'
import { ZoomIn, ZoomOut, Maximize2, Download, Move } from 'lucide-react'

interface BPMNViewerProps {
  process: BPMNProcess
  className?: string
  editable?: boolean
}

export default function BPMNViewer({ process, className = '', editable = false }: BPMNViewerProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 3))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.5))
  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) { // Left click
      setIsDragging(true)
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const downloadSVG = () => {
    if (!svgRef.current) return
    
    const svgData = new XMLSerializer().serializeToString(svgRef.current)
    const blob = new Blob([svgData], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${process.name.replace(/\s+/g, '_')}.svg`
    link.click()
    URL.revokeObjectURL(url)
  }

  const renderElement = (element: any) => {
    switch (element.type) {
      case 'startEvent':
        return (
          <g key={element.id}>
            <circle
              cx={element.x + 18}
              cy={element.y + 18}
              r="18"
              fill="#e8f5e9"
              stroke="#4caf50"
              strokeWidth="2"
            />
            <text
              x={element.x + 18}
              y={element.y + 50}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
            >
              {element.name}
            </text>
          </g>
        )
      
      case 'endEvent':
        return (
          <g key={element.id}>
            <circle
              cx={element.x + 18}
              cy={element.y + 18}
              r="18"
              fill="#ffebee"
              stroke="#f44336"
              strokeWidth="3"
            />
            <text
              x={element.x + 18}
              y={element.y + 50}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
            >
              {element.name}
            </text>
          </g>
        )
      
      case 'task':
        return (
          <g key={element.id}>
            <rect
              x={element.x}
              y={element.y}
              width={element.width || 100}
              height={element.height || 80}
              rx="10"
              fill="#e3f2fd"
              stroke="#2196f3"
              strokeWidth="2"
            />
            <text
              x={element.x + (element.width || 100) / 2}
              y={element.y + (element.height || 80) / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fill="#333"
            >
              {element.name}
            </text>
          </g>
        )
      
      case 'gateway':
        return (
          <g key={element.id}>
            <path
              d={`M ${element.x + 25} ${element.y} L ${element.x + 50} ${element.y + 25} L ${element.x + 25} ${element.y + 50} L ${element.x} ${element.y + 25} Z`}
              fill="#fff3e0"
              stroke="#ff9800"
              strokeWidth="2"
            />
            <text
              x={element.x + 25}
              y={element.y + 25}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="20"
              fill="#ff9800"
            >
              ×
            </text>
            <text
              x={element.x + 25}
              y={element.y + 65}
              textAnchor="middle"
              fontSize="12"
              fill="#333"
            >
              {element.name}
            </text>
          </g>
        )
      
      default:
        return null
    }
  }

  const renderFlow = (flow: any) => {
    const source = process.elements.find(e => e.id === flow.source)
    const target = process.elements.find(e => e.id === flow.target)
    
    if (!source || !target) return null
    
    const sourceX = source.x + (source.width || 36) / 2
    const sourceY = source.y + (source.height || 36) / 2
    const targetX = target.x + (target.width || 36) / 2
    const targetY = target.y + (target.height || 36) / 2
    
    // Calculate arrow head position
    const angle = Math.atan2(targetY - sourceY, targetX - sourceX)
    const arrowLength = 10
    const arrowAngle = Math.PI / 6
    
    const arrowX1 = targetX - arrowLength * Math.cos(angle - arrowAngle)
    const arrowY1 = targetY - arrowLength * Math.sin(angle - arrowAngle)
    const arrowX2 = targetX - arrowLength * Math.cos(angle + arrowAngle)
    const arrowY2 = targetY - arrowLength * Math.sin(angle + arrowAngle)
    
    return (
      <g key={flow.id}>
        <line
          x1={sourceX}
          y1={sourceY}
          x2={targetX}
          y2={targetY}
          stroke="#666"
          strokeWidth="2"
          markerEnd={`url(#arrowhead-${flow.id})`}
        />
        <defs>
          <marker
            id={`arrowhead-${flow.id}`}
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3, 0 6"
              fill="#666"
            />
          </marker>
        </defs>
        {flow.label && (
          <text
            x={(sourceX + targetX) / 2}
            y={(sourceY + targetY) / 2 - 5}
            textAnchor="middle"
            fontSize="11"
            fill="#666"
            style={{ backgroundColor: 'white' }}
          >
            {flow.label}
          </text>
        )}
      </g>
    )
  }

  return (
    <div className={`relative bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Toolbar */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-white rounded-lg shadow-md p-2">
        <button
          onClick={handleZoomIn}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Zoom In"
        >
          <ZoomIn size={16} />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Zoom Out"
        >
          <ZoomOut size={16} />
        </button>
        <button
          onClick={handleReset}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Reset View"
        >
          <Maximize2 size={16} />
        </button>
        <div className="w-px h-6 bg-gray-300" />
        <button
          onClick={downloadSVG}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Download SVG"
        >
          <Download size={16} />
        </button>
        {isDragging && (
          <div className="flex items-center gap-1 px-2">
            <Move size={14} />
            <span className="text-xs">Dragging</span>
          </div>
        )}
      </div>

      {/* SVG Canvas */}
      <div 
        className="w-full h-full overflow-hidden cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox="0 0 1000 600"
          style={{
            transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
            transformOrigin: 'center',
            transition: isDragging ? 'none' : 'transform 0.2s'
          }}
        >
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f0f0f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Render flows first (so they appear behind elements) */}
          {process.flows.map(renderFlow)}
          
          {/* Render elements */}
          {process.elements.map(renderElement)}
        </svg>
      </div>

      {/* Process Info */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
        <h3 className="font-semibold text-sm">{process.name}</h3>
        <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
          <span>{process.elements.length} elements</span>
          <span>{process.flows.length} flows</span>
          <span>Zoom: {Math.round(zoom * 100)}%</span>
        </div>
      </div>
    </div>
  )
}