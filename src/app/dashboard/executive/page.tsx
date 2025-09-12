'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Users, DollarSign, Clock, Activity, Target, AlertTriangle, CheckCircle, BarChart3, PieChart, LineChart, ArrowUpRight, ArrowDownRight, Calendar, Filter, Download, RefreshCw, ChevronRight, Building2, Zap, Globe, Shield } from 'lucide-react'

export default function ExecutivePage() {
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('revenue')

  const kpiMetrics = [
    {
      id: 'revenue',
      title: 'Total Revenue Impact',
      value: '$2.4M',
      change: '+18.5%',
      trend: 'up',
      description: 'Process optimization savings',
      target: '$2.8M',
      progress: 85.7
    },
    {
      id: 'efficiency',
      title: 'Process Efficiency',
      value: '94.2%',
      change: '+12.3%',
      trend: 'up',
      description: 'Overall process performance',
      target: '96%',
      progress: 98.1
    },
    {
      id: 'automation',
      title: 'Automation Rate',
      value: '78%',
      change: '+5.8%',
      trend: 'up',
      description: 'Processes automated',
      target: '85%',
      progress: 91.8
    },
    {
      id: 'compliance',
      title: 'Compliance Score',
      value: '98.5%',
      change: '+2.1%',
      trend: 'up',
      description: 'Regulatory compliance',
      target: '99%',
      progress: 99.5
    }
  ]

  const departmentMetrics = [
    {
      name: 'Finance',
      processes: 45,
      efficiency: 96.2,
      savings: '$450K',
      automation: 82,
      trend: 'up',
      change: '+8.3%',
      issues: 2
    },
    {
      name: 'Operations',
      processes: 78,
      efficiency: 91.8,
      savings: '$680K',
      automation: 75,
      trend: 'up',
      change: '+12.1%',
      issues: 5
    },
    {
      name: 'HR',
      processes: 34,
      efficiency: 88.5,
      savings: '$280K',
      automation: 68,
      trend: 'down',
      change: '-3.2%',
      issues: 8
    },
    {
      name: 'IT',
      processes: 56,
      efficiency: 94.7,
      savings: '$520K',
      automation: 89,
      trend: 'up',
      change: '+15.6%',
      issues: 1
    },
    {
      name: 'Sales',
      processes: 29,
      efficiency: 87.3,
      savings: '$320K',
      automation: 71,
      trend: 'up',
      change: '+6.8%',
      issues: 4
    }
  ]

  const recentAlerts = [
    {
      id: '1',
      type: 'performance',
      severity: 'high',
      title: 'Payment Processing Bottleneck',
      department: 'Finance',
      time: '2 hours ago',
      impact: 'High',
      description: 'Transaction processing time increased by 45%'
    },
    {
      id: '2',
      type: 'compliance',
      severity: 'medium',
      title: 'GDPR Compliance Review Due',
      department: 'Legal',
      time: '4 hours ago',
      impact: 'Medium',
      description: 'Quarterly compliance review scheduled for completion'
    },
    {
      id: '3',
      type: 'automation',
      severity: 'low',
      title: 'RPA Bot Performance Optimization',
      department: 'Operations',
      time: '6 hours ago',
      impact: 'Low',
      description: 'Invoice processing bot efficiency can be improved by 12%'
    },
    {
      id: '4',
      type: 'budget',
      severity: 'medium',
      title: 'Q1 Budget Variance Alert',
      department: 'Finance',
      time: '1 day ago',
      impact: 'Medium',
      description: 'Process optimization budget 15% over projected'
    }
  ]

  const initiatives = [
    {
      id: '1',
      name: 'Digital Transformation Phase 2',
      progress: 68,
      budget: '$2.4M',
      spent: '$1.6M',
      timeline: 'Q2 2024',
      roi: '245%',
      status: 'on_track',
      owner: 'CTO Office',
      impact: 'High'
    },
    {
      id: '2',
      name: 'Supply Chain Automation',
      progress: 42,
      budget: '$1.8M',
      spent: '$756K',
      timeline: 'Q3 2024',
      roi: '180%',
      status: 'at_risk',
      owner: 'Operations',
      impact: 'High'
    },
    {
      id: '3',
      name: 'Compliance Management System',
      progress: 85,
      budget: '$950K',
      spent: '$808K',
      timeline: 'Q1 2024',
      roi: '120%',
      status: 'ahead',
      owner: 'Legal & Compliance',
      impact: 'Medium'
    },
    {
      id: '4',
      name: 'Employee Experience Platform',
      progress: 23,
      budget: '$1.2M',
      spent: '$276K',
      timeline: 'Q4 2024',
      roi: '165%',
      status: 'on_track',
      owner: 'HR Technology',
      impact: 'Medium'
    }
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'on_track': return 'text-green-600 bg-green-100'
      case 'at_risk': return 'text-red-600 bg-red-100'
      case 'ahead': return 'text-blue-600 bg-blue-100'
      case 'delayed': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <ArrowUpRight className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-600" />
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Executive Dashboard</h1>
          <p className="text-muted-foreground mt-2">Strategic overview of process performance and business impact</p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-background text-foreground"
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
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiMetrics.map((metric) => (
          <div 
            key={metric.id}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
              selectedMetric === metric.id 
                ? 'border-primary bg-accent' 
                : 'border-border bg-card hover:border-border'
            }`}
            onClick={() => setSelectedMetric(metric.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-muted p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex items-center space-x-1 text-sm">
                {metric.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4 text-green-600" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-600" />
                )}
                <span className={`font-semibold ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">{metric.title}</h3>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
              
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Target: {metric.target}</span>
                  <span className="text-foreground">{metric.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1">
                  <div 
                    className="bg-primary h-1 rounded-full transition-all duration-300"
                    style={{ width: `${metric.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Department Performance</h2>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-accent/50 rounded-lg">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                </button>
                <button className="p-2 hover:bg-accent/50 rounded-lg">
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {departmentMetrics.map((dept, index) => (
                <div key={index} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-muted p-2 rounded-lg">
                        <Building2 className="h-5 w-5 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{dept.name}</h3>
                        <p className="text-sm text-muted-foreground">{dept.processes} active processes</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getTrendIcon(dept.trend)}
                      <span className={`text-sm font-semibold ${dept.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {dept.change}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Efficiency</p>
                      <p className="font-semibold text-foreground">{dept.efficiency}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Savings</p>
                      <p className="font-semibold text-foreground">{dept.savings}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Automation</p>
                      <p className="font-semibold text-foreground">{dept.automation}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Issues</p>
                      <div className="flex items-center space-x-1">
                        <p className="font-semibold text-foreground">{dept.issues}</p>
                        {dept.issues > 0 && <AlertTriangle className="h-4 w-4 text-yellow-600" />}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          dept.efficiency >= 95 ? 'bg-green-500' :
                          dept.efficiency >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${dept.efficiency}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold text-foreground">Recent Alerts</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                  
                  <h3 className="font-medium text-foreground mb-1">{alert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{alert.department}</span>
                    <span className={`font-medium ${
                      alert.impact === 'High' ? 'text-red-600' : 
                      alert.impact === 'Medium' ? 'text-yellow-600' : 
                      'text-green-600'
                    }`}>
                      {alert.impact} Impact
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-border">
              <button className="w-full py-2 text-center text-sm text-muted-foreground hover:text-foreground border border-input rounded-md hover:bg-accent transition-colors">
                View All Alerts
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Strategic Initiatives</h2>
            <button className="text-foreground hover:text-foreground/80 text-sm font-medium">
              View All Initiatives
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {initiatives.map((initiative) => (
              <div key={initiative.id} className="border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{initiative.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Owner: {initiative.owner}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(initiative.status)}`}>
                        {initiative.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Progress</p>
                    <p className="text-xl font-bold text-foreground">{initiative.progress}%</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        initiative.status === 'on_track' ? 'bg-green-500' :
                        initiative.status === 'at_risk' ? 'bg-red-500' :
                        initiative.status === 'ahead' ? 'bg-blue-500' : 'bg-gray-500'
                      }`}
                      style={{ width: `${initiative.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Budget</p>
                    <p className="font-semibold text-foreground">{initiative.budget}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Spent</p>
                    <p className="font-semibold text-foreground">{initiative.spent}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Timeline</p>
                    <p className="font-semibold text-foreground">{initiative.timeline}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Expected ROI</p>
                    <p className="font-semibold text-green-600">{initiative.roi}</p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Impact: {initiative.impact}</span>
                    <span className="font-medium text-foreground">Savings: {initiative.budget}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold text-foreground">Risk Assessment</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg dark:bg-red-900/20 dark:border-red-800">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <div>
                    <h3 className="font-medium text-foreground">High Risk</h3>
                    <p className="text-sm text-muted-foreground">Supply chain disruption potential</p>
                  </div>
                </div>
                <span className="text-red-600 font-semibold">3</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg dark:bg-yellow-900/20 dark:border-yellow-800">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <div>
                    <h3 className="font-medium text-foreground">Medium Risk</h3>
                    <p className="text-sm text-muted-foreground">Process bottlenecks identified</p>
                  </div>
                </div>
                <span className="text-yellow-600 font-semibold">8</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg dark:bg-green-900/20 dark:border-green-800">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <h3 className="font-medium text-foreground">Low Risk</h3>
                    <p className="text-sm text-muted-foreground">Processes operating normally</p>
                  </div>
                </div>
                <span className="text-green-600 font-semibold">24</span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-foreground">Risk Mitigation Actions</h3>
                <button className="text-sm text-primary hover:underline">View Details</button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                92% of identified risks have mitigation plans in place with assigned owners and timelines.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-semibold text-foreground">Key Insights</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-6">
              <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800">
                <div className="bg-blue-100 p-2 rounded-lg dark:bg-blue-900/30">
                  <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Process Automation ROI</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Automated processes show 234% ROI on average, with payback period of 8.2 months.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded dark:bg-blue-900/30 dark:text-blue-400">
                      +12% from last quarter
                    </span>
                    <span className="text-muted-foreground">vs industry benchmark</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200 dark:bg-green-900/20 dark:border-green-800">
                <div className="bg-green-100 p-2 rounded-lg dark:bg-green-900/30">
                  <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Efficiency Gains</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Top performing departments achieved 95%+ efficiency through standardization.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded dark:bg-green-900/30 dark:text-green-400">
                      3 departments leading
                    </span>
                    <span className="text-muted-foreground">in peer comparison</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-lg border border-purple-200 dark:bg-purple-900/20 dark:border-purple-800">
                <div className="bg-purple-100 p-2 rounded-lg dark:bg-purple-900/30">
                  <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Compliance Excellence</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    98.5% compliance score maintained across all regulatory frameworks.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded dark:bg-purple-900/30 dark:text-purple-400">
                      Industry leading
                    </span>
                    <span className="text-muted-foreground">benchmark achievement</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-border">
              <button className="w-full py-2 text-center text-sm text-primary hover:underline">
                View Detailed Analytics Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}