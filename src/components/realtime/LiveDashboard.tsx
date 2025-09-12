"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { useWebSocket } from "@/hooks/useWebSocket"
import { LineChart } from "@/components/charts/LineChart"
import { BarChart } from "@/components/charts/BarChart"
import { Activity, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface LiveDataPoint {
  timestamp: string
  value: number
  [key: string]: any
}

interface LiveDashboardProps {
  wsUrl: string
  className?: string
}

const LiveDashboard = React.forwardRef<HTMLDivElement, LiveDashboardProps>(
  ({ wsUrl, className }, ref) => {
    const [liveData, setLiveData] = React.useState<LiveDataPoint[]>([])
    const [alerts, setAlerts] = React.useState<any[]>([])
    const maxDataPoints = 20

    const { isConnected, data } = useWebSocket(wsUrl, {
      onMessage: (newData) => {
        // Add new data point
        setLiveData(prev => {
          const newPoint = {
            timestamp: new Date().toLocaleTimeString(),
            value: newData.value || Math.random() * 100,
            ...newData
          }
          
          const updated = [...prev, newPoint]
          return updated.length > maxDataPoints 
            ? updated.slice(updated.length - maxDataPoints) 
            : updated
        })
        
        // Check for alerts
        if (newData.alert) {
          setAlerts(prev => [
            {
              id: Date.now(),
              message: newData.alert.message,
              severity: newData.alert.severity || 'info',
              timestamp: new Date().toLocaleTimeString()
            },
            ...prev.slice(0, 9) // Keep only last 10 alerts
          ])
        }
      }
    })

    // Generate mock data if no WebSocket connection
    React.useEffect(() => {
      if (!wsUrl) {
        const interval = setInterval(() => {
          setLiveData(prev => {
            const newPoint = {
              timestamp: new Date().toLocaleTimeString(),
              value: Math.random() * 100
            }
            
            const updated = [...prev, newPoint]
            return updated.length > maxDataPoints 
              ? updated.slice(updated.length - maxDataPoints) 
              : updated
          })
        }, 2000)
        
        return () => clearInterval(interval)
      }
    }, [wsUrl])

    const getAlertIcon = (severity: string) => {
      switch (severity) {
        case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />
        case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />
        case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />
        default: return <Activity className="h-4 w-4 text-blue-500" />
      }
    }

    return (
      <div ref={ref} className={className}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Live Data Stream</CardTitle>
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs text-muted-foreground">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <LineChart 
                data={liveData} 
                dataKey="value" 
                xAxisKey="timestamp" 
                height={200}
                color="#3b82f6"
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">System Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <Activity className="h-8 w-8 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium">CPU Usage</p>
                    <p className="text-2xl font-bold">64%</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <Clock className="h-8 w-8 text-green-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium">Response Time</p>
                    <p className="text-2xl font-bold">124ms</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Process Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  data={[
                    { name: 'Process A', efficiency: 85 },
                    { name: 'Process B', efficiency: 92 },
                    { name: 'Process C', efficiency: 78 },
                    { name: 'Process D', efficiency: 88 },
                    { name: 'Process E', efficiency: 95 }
                  ]} 
                  dataKey="efficiency" 
                  xAxisKey="name" 
                  height={300}
                  color="#10b981"
                />
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.length > 0 ? (
                  alerts.map((alert) => (
                    <div key={alert.id} className="flex items-start p-3 bg-muted rounded-lg">
                      <div className="mt-0.5 mr-3">
                        {getAlertIcon(alert.severity)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
                    <p>No recent alerts</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }
)

LiveDashboard.displayName = "LiveDashboard"

export { LiveDashboard }