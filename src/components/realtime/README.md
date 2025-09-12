# Real-time Components

Components for displaying and interacting with real-time data streams.

## Components

### LiveDashboard
A comprehensive dashboard for monitoring real-time data streams and system metrics.

```tsx
import { LiveDashboard } from '@/components/realtime/LiveDashboard'

<LiveDashboard wsUrl="ws://localhost:8080/data" />
```

### DataStream
A component for visualizing a single real-time data stream.

```tsx
import { DataStream } from '@/components/realtime/DataStream'

<DataStream 
  wsUrl="ws://localhost:8080/process-data"
  dataKey="value"
  xAxisKey="timestamp"
  title="Process Efficiency"
  height={300}
  color="#10b981"
/>
```

## Hooks

### useWebSocket
A React hook for managing WebSocket connections.

```tsx
import { useWebSocket } from '@/hooks/useWebSocket'

const { isConnected, data, sendMessage } = useWebSocket('ws://localhost:8080/data', {
  onMessage: (data) => {
    console.log('Received data:', data)
  },
  onOpen: () => {
    console.log('Connection opened')
  },
  onClose: () => {
    console.log('Connection closed')
  }
})

// Send a message
sendMessage({ action: 'subscribe', channel: 'process-data' })
```

## Features

- Real-time data visualization with automatic updates
- WebSocket connection management
- Pause/resume functionality for data streams
- Connection status indicators
- Alert monitoring
- Performance metrics display
- Responsive design for all screen sizes

## Props

### LiveDashboard Props
| Prop | Type | Description |
|------|------|-------------|
| wsUrl | string | WebSocket URL for real-time data |
| className | string | Additional CSS classes |

### DataStream Props
| Prop | Type | Description |
|------|------|-------------|
| wsUrl | string | WebSocket URL for real-time data |
| dataKey | string | Key for the y-axis values |
| xAxisKey | string | Key for the x-axis values |
| title | string | Chart title |
| className | string | Additional CSS classes |
| height | number | Chart height (default: 300) |
| color | string | Chart color (default: #3b82f6) |

### useWebSocket Options
| Option | Type | Description |
|--------|------|-------------|
| onMessage | function | Callback when receiving a message |
| onOpen | function | Callback when connection opens |
| onClose | function | Callback when connection closes |
| onError | function | Callback when connection errors |

## Usage Examples

### Basic Data Stream
```tsx
<DataStream 
  dataKey="cpu"
  xAxisKey="time"
  title="CPU Usage"
/>
```

### Multiple Data Streams
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <DataStream 
    dataKey="memory"
    xAxisKey="time"
    title="Memory Usage"
    color="#ef4444"
  />
  <DataStream 
    dataKey="network"
    xAxisKey="time"
    title="Network Traffic"
    color="#10b981"
  />
</div>
```

### Live Dashboard with Mock Data
```tsx
// When no WebSocket URL is provided, mock data is generated
<LiveDashboard />
```