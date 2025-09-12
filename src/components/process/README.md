# Process Components

A collection of reusable components for process visualization and management.

## Components

### ProcessFlow
A component for visualizing business process flows with BPMN-like diagrams.

```tsx
import { ProcessFlow } from '@/components/process/ProcessFlow'

const nodes = [
  {
    id: '1',
    type: 'start',
    position: { x: 50, y: 150 },
    data: {}
  },
  {
    id: '2',
    type: 'task',
    position: { x: 200, y: 150 },
    data: { 
      label: 'Create Account', 
      description: 'Salesforce CRM',
      icon: 'user'
    }
  },
  {
    id: '3',
    type: 'gateway',
    position: { x: 350, y: 150 },
    data: {}
  },
  {
    id: '4',
    type: 'task',
    position: { x: 500, y: 100 },
    data: { 
      label: 'Send Welcome Email', 
      description: 'Slack',
      icon: 'user'
    }
  },
  {
    id: '5',
    type: 'task',
    position: { x: 500, y: 200 },
    data: { 
      label: 'Schedule Onboarding', 
      description: 'ServiceNow',
      icon: 'settings'
    }
  },
  {
    id: '6',
    type: 'end',
    position: { x: 650, y: 150 },
    data: {}
  }
]

const edges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e3-4', source: '3', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-6', source: '4', target: '6' },
  { id: 'e5-6', source: '5', target: '6' }
]

<ProcessFlow 
  nodes={nodes}
  edges={edges}
  height="400px"
/>
```

### BPMNDiagram
A more advanced BPMN diagram component using React Flow.

```tsx
import { BPMNDiagram } from '@/components/process/BPMNDiagram'

<BPMNDiagram 
  initialNodes={nodes}
  initialEdges={edges}
  height="400px"
/>
```

## Node Types

### Start Node
Represents the beginning of a process.

```tsx
{
  id: '1',
  type: 'start',
  position: { x: 50, y: 150 },
  data: {}
}
```

### End Node
Represents the end of a process.

```tsx
{
  id: '6',
  type: 'end',
  position: { x: 650, y: 150 },
  data: {}
}
```

### Task Node
Represents a single task or activity in the process.

```tsx
{
  id: '2',
  type: 'task',
  position: { x: 200, y: 150 },
  data: { 
    label: 'Create Account', 
    description: 'Salesforce CRM',
    icon: 'user'
  }
}
```

### Gateway Node
Represents a decision point or branching in the process.

```tsx
{
  id: '3',
  type: 'gateway',
  position: { x: 350, y: 150 },
  data: {}
}
```

### Subprocess Node
Represents a complex subprocess that can be expanded.

```tsx
{
  id: '7',
  type: 'subprocess',
  position: { x: 800, y: 150 },
  data: { 
    label: 'Complex Subprocess', 
    description: 'Detailed process steps'
  }
}
```

## Props

### ProcessFlow Props
| Prop | Type | Description |
|------|------|-------------|
| nodes | ProcessNode[] | Nodes to display in the diagram |
| edges | ProcessEdge[] | Edges connecting the nodes |
| className | string | Additional CSS classes |
| height | string \| number | Diagram height (default: "400px") |

### Node Properties
| Property | Type | Description |
|----------|------|-------------|
| id | string | Unique identifier for the node |
| type | "start" \| "end" \| "task" \| "gateway" \| "subprocess" | Node type |
| position | { x: number, y: number } | Node position coordinates |
| data | object | Node data including label, description, and icon |

### Edge Properties
| Property | Type | Description |
|----------|------|-------------|
| id | string | Unique identifier for the edge |
| source | string | Source node ID |
| target | string | Target node ID |

## Features

- Interactive process diagramming with drag-and-drop
- Multiple node types for BPMN elements
- Connection creation between nodes
- Customizable styling and positioning
- Responsive design
- Keyboard navigation support
- Touch-friendly controls for mobile devices

## Accessibility

- Proper ARIA attributes for screen readers
- Keyboard navigation support
- High contrast color schemes
- Focus management for interactive elements