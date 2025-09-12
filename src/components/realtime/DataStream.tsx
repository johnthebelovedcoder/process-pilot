"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { useWebSocket } from "@/hooks/useWebSocket"
import { LineChart } from "@/components/charts/LineChart"
import { Activity, Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface DataStreamProps {
  wsUrl?: string
  dataKey: string
  xAxisKey: string
  title: string
  className?: string
  height?: number
  color?: string
}

const DataStream = React.forwardRef<HTMLDivElement, DataStreamProps>(
  ({ 
    wsUrl, 
    dataKey, 
    xAxisKey, 
    title, 
    className, 
    height = 300, 
    color = "#3b82f6" 
  }, ref) => {
    const [data, setData] = React.useState<any[]>([])
    const [isPaused, setIsPaused] = React.useState(false)
    const maxDataPoints = 30

    const { isConnected } = useWebSocket(wsUrl || '', {
      onMessage: (newData) => {
        if (!isPaused) {
          setData(prev => {
            const updated = [...prev, newData]
            return updated.length > maxDataPoints 
              ? updated.slice(updated.length - maxDataPoints) 
              : updated
          })
        }
      }
    })

    // Generate mock data if no WebSocket connection
    React.useEffect(() => {
      if (!wsUrl) {
        const interval = setInterval(() => {
          if (!isPaused) {
            setData(prev => {
              const newPoint = {
                [xAxisKey]: new Date().toLocaleTimeString(),
                [dataKey]: Math.random() * 100
              }
              
              const updated = [...prev, newPoint]
              return updated.length > maxDataPoints 
                ? updated.slice(updated.length - maxDataPoints) 
                : updated
            })
          }
        }, 1000)
        
        return () => clearInterval(interval)
      }
    }, [wsUrl, isPaused, dataKey, xAxisKey])

    const handleClear = () => {
      setData([])
    }

    return (
      <Card ref={ref} className={className}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-xs text-muted-foreground">
              {isConnected ? 'Live' : 'Offline'}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </Button>
              <Button size="sm" variant="outline" onClick={handleClear}>
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              {data.length} data points
            </div>
          </div>
          
          <LineChart 
            data={data} 
            dataKey={dataKey} 
            xAxisKey={xAxisKey} 
            height={height}
            color={color}
          />
        </CardContent>
      </Card>
    )
  }
)

DataStream.displayName = "DataStream"

export { DataStream }