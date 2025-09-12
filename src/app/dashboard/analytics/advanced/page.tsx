"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  Filter,
  Download,
  RefreshCw
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"
import { LineChart } from "@/components/charts/LineChart"
import { PieChart } from "@/components/charts/PieChart"

interface ProcessMetric {
  name: string
  avgTime: string
  efficiency: number
  bottlenecks: number
  trend: "up" | "down"
  change: string
  volume: number
  errorRate: number
}

interface PerformanceTrend {
  month: string
  efficiency: number
  volume: number
}

interface Bottleneck {
  process: string
  bottleneck: string
  impact: "High" | "Medium" | "Low"
  avgDelay: string
  frequency: number
}

interface AdvancedAnalyticsProps {
  className?: string
}

const AdvancedAnalytics = React.forwardRef<HTMLDivElement, AdvancedAnalyticsProps>(
  ({ className }, ref) => {
    const [timeRange, setTimeRange] = React.useState("30d")
    const [selectedProcess, setSelectedProcess] = React.useState("all")

    const processMetrics: ProcessMetric[] = [
      {
        name: 'Invoice Processing',
        avgTime: '2.3 hours',
        efficiency: 87.5,
        bottlenecks: 2,
        trend: 'up',
        change: '+12%',
        volume: 450,
        errorRate: 2.1
      },
      {
        name: 'Employee Onboarding',
        avgTime: '3.8 days',
        efficiency: 92.1,
        bottlenecks: 1,
        trend: 'up',
        change: '+8%',
        volume: 28,
        errorRate: 1.3
      },
      {
        name: 'Customer Support Ticket',
        avgTime: '4.2 hours',
        efficiency: 78.3,
        bottlenecks: 4,
        trend: 'down',
        change: '-5%',
        volume: 1240,
        errorRate: 5.7
      },
      {
        name: 'Purchase Order Approval',
        avgTime: '1.5 days',
        efficiency: 94.8,
        bottlenecks: 0,
        trend: 'up',
        change: '+15%',
        volume: 185,
        errorRate: 0.8
      },
      {
        name: 'Expense Reporting',
        avgTime: '45 minutes',
        efficiency: 89.2,
        bottlenecks: 1,
        trend: 'up',
        change: '+6%',
        volume: 320,
        errorRate: 3.2
      }
    ]

    const performanceTrends: PerformanceTrend[] = [
      { month: 'Jan', efficiency: 82, volume: 1850 },
      { month: 'Feb', efficiency: 85, volume: 1920 },
      { month: 'Mar', efficiency: 87, volume: 2100 },
      { month: 'Apr', efficiency: 89, volume: 2280 },
      { month: 'May', efficiency: 88, volume: 2150 },
      { month: 'Jun', efficiency: 91, volume: 2350 }
    ]

    const bottleneckAnalysis: Bottleneck[] = [
      {
        process: 'Customer Support Ticket',
        bottleneck: 'Manual ticket assignment',
        impact: 'High',
        avgDelay: '2.1 hours',
        frequency: 85
      },
      {
        process: 'Invoice Processing',
        bottleneck: 'Approval workflow delays',
        impact: 'Medium',
        avgDelay: '45 minutes',
        frequency: 42
      },
      {
        process: 'Employee Onboarding',
        bottleneck: 'Document verification',
        impact: 'Low',
        avgDelay: '1.2 days',
        frequency: 18
      }
    ]

    const getTrendIcon = (trend: "up" | "down") => {
      return trend === 'up' ? (
        <TrendingUp className="h-4 w-4 text-green-600" />
      ) : (
        <TrendingDown className="h-4 w-4 text-red-600" />
      )
    }

    const getEfficiencyColor = (efficiency: number) => {
      if (efficiency >= 90) return 'text-green-600 bg-green-100'
      if (efficiency >= 80) return 'text-yellow-600 bg-yellow-100'
      return 'text-red-600 bg-red-100'
    }

    const getImpactColor = (impact: string) => {
      switch (impact) {
        case 'High': return 'text-red-600 bg-red-100'
        case 'Medium': return 'text-yellow-600 bg-yellow-100'
        case 'Low': return 'text-green-600 bg-green-100'
        default: return 'text-gray-600 bg-gray-100'
      }
    }

    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Advanced Process Analytics</h1>
            <p className="text-muted-foreground mt-2">
              Deep insights and performance metrics for your business processes
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="12m">Last 12 months</option>
            </select>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex items-center justify-between mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <Activity className="h-6 w-6 text-foreground" />
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Active Processes</p>
                <p className="text-2xl font-bold text-foreground">23</p>
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-foreground" />
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Avg Efficiency</p>
                <p className="text-2xl font-bold text-foreground">89.2%</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm">+7.3% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <Clock className="h-6 w-6 text-foreground" />
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Avg Processing Time</p>
                <p className="text-2xl font-bold text-foreground">2.4h</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-green-600">
                <TrendingDown className="h-4 w-4 mr-1" />
                <span className="text-sm">-18min vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-foreground" />
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Bottlenecks</p>
                <p className="text-2xl font-bold text-foreground">8</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-red-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm">+2 vs last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Process Efficiency Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <LineChart 
                data={performanceTrends}
                dataKey="efficiency"
                xAxisKey="month"
                height={300}
                color="#3b82f6"
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Process Volume Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <PieChart 
                data={processMetrics.map(metric => ({
                  name: metric.name,
                  value: metric.volume
                }))}
                height={300}
                colors={["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]}
              />
            </CardContent>
          </Card>
        </div>

        {/* Process Performance Table */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Process Performance</CardTitle>
              <div className="flex items-center space-x-2">
                <select 
                  value={selectedProcess}
                  onChange={(e) => setSelectedProcess(e.target.value)}
                  className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                >
                  <option value="all">All Processes</option>
                  <option value="invoice">Invoice Processing</option>
                  <option value="onboarding">Employee Onboarding</option>
                  <option value="support">Customer Support</option>
                </select>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Process</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Avg Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Efficiency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Volume</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Error Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Bottlenecks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Trend</th>
                  </tr>
                </thead>
                <tbody className="bg-card divide-y divide-border">
                  {processMetrics.map((process, index) => (
                    <tr key={index} className="hover:bg-accent/50">
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-foreground">
                        {process.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                        {process.avgTime}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEfficiencyColor(process.efficiency)}`}>
                          {process.efficiency}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                        {process.volume.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                        {process.errorRate}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1">
                          <span className="text-foreground font-medium">{process.bottlenecks}</span>
                          {process.bottlenecks > 0 && <AlertTriangle className="h-4 w-4 text-yellow-600" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1">
                          {getTrendIcon(process.trend)}
                          <span className={`text-sm font-semibold ${process.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            {process.change}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Bottleneck Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Bottleneck Analysis</CardTitle>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {bottleneckAnalysis.map((item, index) => (
                <div key={index} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{item.process}</h3>
                      <p className="text-sm text-muted-foreground">{item.bottleneck}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(item.impact)}`}>
                      {item.impact} Impact
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Average Delay</p>
                      <p className="font-medium text-foreground">{item.avgDelay}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Frequency</p>
                      <p className="font-medium text-foreground">{item.frequency}% of cases</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
)

AdvancedAnalytics.displayName = "AdvancedAnalytics"

export { AdvancedAnalytics }