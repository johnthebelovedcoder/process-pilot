'use client'

import { useState } from 'react'
import { BarChart3, TrendingUp, TrendingDown, Clock, Zap, AlertTriangle, CheckCircle, Activity, Filter, Calendar, Download, RefreshCw, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedProcess, setSelectedProcess] = useState('all')

  const processMetrics = [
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

  const performanceTrends = [
    { month: 'Jan', efficiency: 82, volume: 1850 },
    { month: 'Feb', efficiency: 85, volume: 1920 },
    { month: 'Mar', efficiency: 87, volume: 2100 },
    { month: 'Apr', efficiency: 89, volume: 2280 },
    { month: 'May', efficiency: 88, volume: 2150 },
    { month: 'Jun', efficiency: 91, volume: 2350 }
  ]

  const bottleneckAnalysis = [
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

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <ArrowUpRight className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-600" />
    )
  }

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 90) return 'text-green-600 bg-green-100'
    if (efficiency >= 80) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-red-600 bg-red-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Process Analytics</h1>
          <p className="text-muted-foreground mt-2">Operational insights and performance metrics for your processes</p>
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
          <button className="p-2 hover:bg-accent/50 rounded-lg border border-input">
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Activity className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Active Processes</p>
              <p className="text-2xl font-bold text-foreground">23</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Avg Efficiency</p>
              <p className="text-2xl font-bold text-foreground">89.2%</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <ArrowUpRight className="h-4 w-4 mr-1" />
            <span className="text-sm">+7.3% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Clock className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Avg Processing Time</p>
              <p className="text-2xl font-bold text-foreground">2.4h</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <ArrowDownRight className="h-4 w-4 mr-1" />
            <span className="text-sm">-18min vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Bottlenecks</p>
              <p className="text-2xl font-bold text-foreground">8</p>
            </div>
          </div>
          <div className="flex items-center text-red-600">
            <ArrowUpRight className="h-4 w-4 mr-1" />
            <span className="text-sm">+2 vs last month</span>
          </div>
        </div>
      </div>

      {/* Process Performance Table */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Process Performance</h2>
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
              <button className="p-2 hover:bg-accent/50 rounded-lg">
                <Filter className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-6">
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
        </div>
      </div>

      {/* Bottleneck Analysis */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Bottleneck Analysis</h2>
        </div>
        
        <div className="p-6">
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
        </div>
      </div>
    </div>
  )
}