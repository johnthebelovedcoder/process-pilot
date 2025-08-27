'use client'

import { useState } from 'react'
import { ArrowLeftRight, TrendingUp, TrendingDown, Clock, Zap, Users, BarChart3, CheckCircle, XCircle, AlertTriangle, Plus, RefreshCw, Download, Filter } from 'lucide-react'

export default function ComparisonPage() {
  const [selectedProcess, setSelectedProcess] = useState('invoice-processing')
  const [comparisonType, setComparisonType] = useState('before-after')
  const [timeRange, setTimeRange] = useState('30d')

  const processes = [
    { id: 'invoice-processing', name: 'Invoice Processing' },
    { id: 'employee-onboarding', name: 'Employee Onboarding' },
    { id: 'customer-support', name: 'Customer Support Ticket' },
    { id: 'purchase-order', name: 'Purchase Order Approval' },
    { id: 'expense-reporting', name: 'Expense Reporting' }
  ]

  const comparisonData = {
    'invoice-processing': {
      before: {
        avgTime: '4.2 hours',
        efficiency: 68.5,
        errorRate: 8.3,
        cost: '$45.20',
        volume: 285,
        steps: 12,
        bottlenecks: 5,
        satisfaction: 3.2
      },
      after: {
        avgTime: '2.1 hours',
        efficiency: 87.5,
        errorRate: 2.1,
        cost: '$28.90',
        volume: 450,
        steps: 8,
        bottlenecks: 2,
        satisfaction: 4.6
      },
      improvements: [
        { metric: 'Processing Time', improvement: '50% faster', type: 'positive' },
        { metric: 'Efficiency', improvement: '+19%', type: 'positive' },
        { metric: 'Error Rate', improvement: '-75%', type: 'positive' },
        { metric: 'Cost per Process', improvement: '$16.30 saved', type: 'positive' },
        { metric: 'Volume Handled', improvement: '+58%', type: 'positive' },
        { metric: 'Process Steps', improvement: '4 steps removed', type: 'positive' },
        { metric: 'Bottlenecks', improvement: '3 bottlenecks resolved', type: 'positive' },
        { metric: 'User Satisfaction', improvement: '+1.4 points', type: 'positive' }
      ],
      timeline: [
        { date: '2023-10', before: 68, after: null, label: 'Baseline' },
        { date: '2023-11', before: 65, after: null, label: 'Pre-optimization' },
        { date: '2023-12', before: 69, after: 72, label: 'Implementation Start' },
        { date: '2024-01', before: null, after: 78, label: 'Early Results' },
        { date: '2024-02', before: null, after: 84, label: 'Stabilization' },
        { date: '2024-03', before: null, after: 87, label: 'Current' }
      ]
    }
  }

  const currentData = comparisonData[selectedProcess] || comparisonData['invoice-processing']

  const getImprovementIcon = (type) => {
    return type === 'positive' ? (
      <TrendingUp className="h-4 w-4 text-green-600" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-600" />
    )
  }

  const getMetricIcon = (metric) => {
    switch (metric) {
      case 'Processing Time': return <Clock className="h-5 w-5" />
      case 'Efficiency': return <Zap className="h-5 w-5" />
      case 'Error Rate': return <XCircle className="h-5 w-5" />
      case 'Cost per Process': return <BarChart3 className="h-5 w-5" />
      case 'Volume Handled': return <Users className="h-5 w-5" />
      case 'Process Steps': return <CheckCircle className="h-5 w-5" />
      case 'Bottlenecks': return <AlertTriangle className="h-5 w-5" />
      case 'User Satisfaction': return <TrendingUp className="h-5 w-5" />
      default: return <BarChart3 className="h-5 w-5" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Process Comparison</h1>
          <p className="text-muted-foreground mt-2">Compare process performance before and after optimization</p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
          >
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="6m">Last 6 months</option>
            <option value="12m">Last 12 months</option>
          </select>
          <button className="p-2 hover:bg-accent/50 rounded-lg border border-input">
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Process Selection and Comparison Type */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Select Process</label>
          <select 
            value={selectedProcess}
            onChange={(e) => setSelectedProcess(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
          >
            {processes.map((process) => (
              <option key={process.id} value={process.id}>{process.name}</option>
            ))}
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Comparison Type</label>
          <select 
            value={comparisonType}
            onChange={(e) => setComparisonType(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
          >
            <option value="before-after">Before vs After Optimization</option>
            <option value="period-comparison">Period Comparison</option>
            <option value="version-comparison">Version Comparison</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Comparison */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground flex items-center space-x-2">
            <ArrowLeftRight className="h-5 w-5" />
            <span>Key Metrics Comparison</span>
          </h2>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-muted p-4 rounded-lg mb-3">
                <Clock className="h-8 w-8 text-foreground mx-auto" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Processing Time</h3>
                <div className="flex items-center justify-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Before</p>
                    <p className="text-lg font-bold text-red-600">{currentData.before.avgTime}</p>
                  </div>
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">After</p>
                    <p className="text-lg font-bold text-green-600">{currentData.after.avgTime}</p>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-semibold">50% faster</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-muted p-4 rounded-lg mb-3">
                <Zap className="h-8 w-8 text-foreground mx-auto" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Efficiency</h3>
                <div className="flex items-center justify-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Before</p>
                    <p className="text-lg font-bold text-red-600">{currentData.before.efficiency}%</p>
                  </div>
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">After</p>
                    <p className="text-lg font-bold text-green-600">{currentData.after.efficiency}%</p>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-semibold">+19%</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-muted p-4 rounded-lg mb-3">
                <XCircle className="h-8 w-8 text-foreground mx-auto" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Error Rate</h3>
                <div className="flex items-center justify-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Before</p>
                    <p className="text-lg font-bold text-red-600">{currentData.before.errorRate}%</p>
                  </div>
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">After</p>
                    <p className="text-lg font-bold text-green-600">{currentData.after.errorRate}%</p>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1 text-green-600">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-semibold">-75%</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-muted p-4 rounded-lg mb-3">
                <BarChart3 className="h-8 w-8 text-foreground mx-auto" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Cost per Process</h3>
                <div className="flex items-center justify-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Before</p>
                    <p className="text-lg font-bold text-red-600">{currentData.before.cost}</p>
                  </div>
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">After</p>
                    <p className="text-lg font-bold text-green-600">{currentData.after.cost}</p>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1 text-green-600">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-semibold">$16.30 saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Improvements */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Detailed Improvements</h2>
        </div>
        
        <div className="p-6">
          <div className="grid gap-4">
            {currentData.improvements.map((improvement, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="bg-card p-2 rounded-lg">
                    {getMetricIcon(improvement.metric)}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{improvement.metric}</h3>
                    <p className="text-sm text-muted-foreground">Performance improvement</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getImprovementIcon(improvement.type)}
                  <span className={`font-semibold ${improvement.type === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                    {improvement.improvement}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Timeline */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Performance Timeline</h2>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {currentData.timeline.map((point, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-muted-foreground font-mono">
                  {point.date}
                </div>
                <div className="flex-1 flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {point.before && (
                      <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                        Before: {point.before}%
                      </div>
                    )}
                    {point.after && (
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        After: {point.after}%
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{point.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <CheckCircle className="h-8 w-8 text-green-600 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">Optimization Success</h3>
            <p className="text-green-800 mb-4">
              The process optimization has delivered significant improvements across all key metrics. 
              Processing time has been cut in half while efficiency increased by 19%.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-green-700 font-semibold">50% faster</span>
                <p className="text-green-600">processing time</p>
              </div>
              <div>
                <span className="text-green-700 font-semibold">75% fewer</span>
                <p className="text-green-600">errors</p>
              </div>
              <div>
                <span className="text-green-700 font-semibold">$16.30</span>
                <p className="text-green-600">cost savings</p>
              </div>
              <div>
                <span className="text-green-700 font-semibold">58% more</span>
                <p className="text-green-600">volume handled</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}