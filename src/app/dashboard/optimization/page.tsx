'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  Target, 
  Zap, 
  DollarSign,
  Clock,
  Users,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Play,
  Pause,
  Settings,
  BarChart3,
  PieChart,
  LineChart,
  Filter,
  Download,
  RefreshCw,
  Lightbulb,
  Brain,
  Workflow,
  Shield,
  Calculator,
  Gauge,
  Scissors,
  Merge,
  GitBranch,
  Sparkles,
  Eye,
  Edit,
  X,
  Star,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Calendar
} from 'lucide-react'

const optimizationRecommendations = [
  {
    id: 'opt-1',
    processId: 'proc-001',
    processName: 'Invoice Approval Workflow',
    type: 'automation',
    priority: 'high',
    impact: 'high',
    effort: 'medium',
    title: 'Automate Invoice Pre-approval for Amounts Under $1,000',
    description: 'Implement automated approval for invoices from verified vendors under $1,000 to reduce processing time by 75%',
    currentState: {
      avgProcessingTime: '4.5 hours',
      manualSteps: 8,
      errorRate: '3.2%',
      monthlyVolume: 1250,
      costPerProcess: 45
    },
    proposedState: {
      avgProcessingTime: '1.1 hours',
      manualSteps: 2,
      errorRate: '0.8%',
      monthlyVolume: 1250,
      costPerProcess: 12
    },
    savings: {
      timeReduction: '75%',
      costSavings: '$41,250/month',
      errorReduction: '75%',
      annualSavings: 495000
    },
    confidence: 92,
    riskLevel: 'low',
    implementationTime: '6-8 weeks',
    requiredResources: ['RPA Developer', 'Business Analyst', 'IT Support'],
    tags: ['automation', 'finance', 'approval-workflow'],
    status: 'pending_approval',
    aiRecommendation: true,
    businessValue: 'High volume process with predictable rules makes it ideal for automation',
    technicalFeasibility: 95,
    changeManagementRisk: 'low',
    complianceImpact: 'positive'
  },
  {
    id: 'opt-2',
    processId: 'proc-002',
    processName: 'Customer Onboarding',
    type: 'streamlining',
    priority: 'high',
    impact: 'medium',
    effort: 'low',
    title: 'Eliminate Redundant Data Entry in Customer Onboarding',
    description: 'Consolidate 4 separate forms into 1 unified form with auto-population from CRM data',
    currentState: {
      avgProcessingTime: '2.8 hours',
      manualSteps: 12,
      errorRate: '5.1%',
      monthlyVolume: 850,
      costPerProcess: 68
    },
    proposedState: {
      avgProcessingTime: '1.2 hours',
      manualSteps: 5,
      errorRate: '1.8%',
      monthlyVolume: 850,
      costPerProcess: 29
    },
    savings: {
      timeReduction: '57%',
      costSavings: '$33,150/month',
      errorReduction: '65%',
      annualSavings: 397800
    },
    confidence: 88,
    riskLevel: 'low',
    implementationTime: '3-4 weeks',
    requiredResources: ['UX Designer', 'Frontend Developer', 'Business Analyst'],
    tags: ['streamlining', 'customer-experience', 'data-entry'],
    status: 'in_progress',
    aiRecommendation: true,
    businessValue: 'Improves customer experience while reducing operational costs',
    technicalFeasibility: 90,
    changeManagementRisk: 'medium',
    complianceImpact: 'neutral'
  },
  {
    id: 'opt-3',
    processId: 'proc-003',
    processName: 'Employee Performance Review',
    type: 'digitization',
    priority: 'medium',
    impact: 'medium',
    effort: 'high',
    title: 'Digital Performance Review Platform',
    description: 'Replace paper-based review process with digital platform including 360-feedback and goal tracking',
    currentState: {
      avgProcessingTime: '6.2 hours',
      manualSteps: 15,
      errorRate: '8.7%',
      monthlyVolume: 120,
      costPerProcess: 125
    },
    proposedState: {
      avgProcessingTime: '3.1 hours',
      manualSteps: 6,
      errorRate: '2.1%',
      monthlyVolume: 120,
      costPerProcess: 62
    },
    savings: {
      timeReduction: '50%',
      costSavings: '$7,560/month',
      errorReduction: '76%',
      annualSavings: 90720
    },
    confidence: 85,
    riskLevel: 'medium',
    implementationTime: '12-16 weeks',
    requiredResources: ['Software Developer', 'HR Specialist', 'Change Manager'],
    tags: ['digitization', 'hr', 'performance-management'],
    status: 'pending_approval',
    aiRecommendation: false,
    businessValue: 'Improves employee experience and provides better analytics',
    technicalFeasibility: 80,
    changeManagementRisk: 'high',
    complianceImpact: 'positive'
  }
]

const processMetrics = {
  totalProcesses: 247,
  optimizedProcesses: 89,
  inProgress: 12,
  pendingApproval: 8,
  totalSavings: 2850000,
  monthlySavings: 237500,
  timeReduced: '156 hours/week',
  errorReduction: '45%',
  automationRate: 68
}

const optimizationCategories = [
  {
    name: 'Automation',
    count: 45,
    avgSavings: 125000,
    difficulty: 'medium',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
  },
  {
    name: 'Streamlining',
    count: 32,
    avgSavings: 85000,
    difficulty: 'low',
    color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    name: 'Digitization',
    count: 18,
    avgSavings: 210000,
    difficulty: 'high',
    color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
  },
  {
    name: 'Elimination',
    count: 12,
    avgSavings: 95000,
    difficulty: 'low',
    color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  }
]

export default function ProcessOptimizationPage() {
  const [activeTab, setActiveTab] = useState('recommendations')
  const [selectedRecommendation, setSelectedRecommendation] = useState(null)
  const [filterPriority, setFilterPriority] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [showDetailModal, setShowDetailModal] = useState(false)

  const filteredRecommendations = optimizationRecommendations.filter(rec => {
    const matchesPriority = filterPriority === 'all' || rec.priority === filterPriority
    const matchesType = filterType === 'all' || rec.type === filterType
    return matchesPriority && matchesType
  })

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    }
  }

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'high': return <TrendingUp className="text-green-600" size={16} />
      case 'medium': return <BarChart3 className="text-yellow-600" size={16} />
      case 'low': return <LineChart className="text-blue-600" size={16} />
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
    }
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Process Optimization Engine</h1>
            <p className="text-muted-foreground">
              AI-powered recommendations to optimize business processes and reduce operational costs
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
              <RefreshCw size={16} />
              Refresh Analysis
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              <Brain size={16} />
              Run AI Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <Lightbulb className="text-yellow-500" size={24} />
            <div>
              <p className="text-2xl font-bold">{filteredRecommendations.length}</p>
              <p className="text-sm text-muted-foreground">Active Recommendations</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-green-600" size={24} />
            <div>
              <p className="text-2xl font-bold">${processMetrics.monthlySavings.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Monthly Savings</p>
            </div>
          </div>
          <div className="mt-2">
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ArrowUp size={12} />
              <span>12.5% vs last month</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-blue-600" size={24} />
            <div>
              <p className="text-2xl font-bold">{processMetrics.timeReduced}</p>
              <p className="text-sm text-muted-foreground">Time Saved</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <Target className="text-purple-600" size={24} />
            <div>
              <p className="text-2xl font-bold">{processMetrics.errorReduction}</p>
              <p className="text-sm text-muted-foreground">Error Reduction</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-orange-600" size={24} />
            <div>
              <p className="text-2xl font-bold">{processMetrics.automationRate}%</p>
              <p className="text-sm text-muted-foreground">Automation Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6">
        <div className="flex gap-6 border-b border-border">
          {['recommendations', 'categories', 'roi-analysis', 'implementation'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors capitalize ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Tab */}
      {activeTab === 'recommendations' && (
        <div>
          {/* Filters and Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="lg:col-span-3 bg-card p-4 rounded-lg border border-border">
              <div className="flex flex-wrap items-center gap-4">
                <Filter size={16} className="text-muted-foreground" />
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-3 py-2 bg-background border border-input rounded-md text-sm"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 bg-background border border-input rounded-md text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="automation">Automation</option>
                  <option value="streamlining">Streamlining</option>
                  <option value="digitization">Digitization</option>
                </select>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{filteredRecommendations.length} recommendations</span>
                  <span>•</span>
                  <span>{filteredRecommendations.filter(r => r.priority === 'high').length} high priority</span>
                </div>
              </div>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border flex items-center justify-center">
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent w-full justify-center">
                <Download size={16} />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Recommendations List */}
          <div className="space-y-6">
            {filteredRecommendations.map((rec) => (
              <div key={rec.id} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-lg font-semibold">{rec.title}</h3>
                      {rec.aiRecommendation && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs dark:bg-blue-900/30 dark:text-blue-400">
                          <Brain size={12} />
                          <span>AI Recommended</span>
                        </div>
                      )}
                      <span className={`px-2 py-1 text-xs rounded ${getPriorityColor(rec.priority)}`}>
                        {rec.priority} priority
                      </span>
                      <span className={`px-2 py-1 text-xs rounded ${
                        rec.type === 'automation' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                        rec.type === 'streamlining' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                      }`}>
                        {rec.type}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-3">{rec.description}</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Process: <span className="font-medium">{rec.processName}</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setSelectedRecommendation(rec)
                        setShowDetailModal(true)
                      }}
                      className="flex items-center gap-1 px-3 py-1 border border-input rounded-md hover:bg-accent text-sm"
                    >
                      <Eye size={14} />
                      <span>Details</span>
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm">
                      <Play size={14} />
                      <span>Implement</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Confidence Score</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-secondary rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${rec.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{rec.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Annual Savings</p>
                    <p className="font-medium text-green-600">${rec.savings.annualSavings.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Time Reduction</p>
                    <p className="font-medium">{rec.savings.timeReduction}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Implementation Time</p>
                    <p className="font-medium">{rec.implementationTime}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Risk Level</p>
                    <p className={`font-medium ${getRiskColor(rec.riskLevel)}`}>{rec.riskLevel}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-2 flex-wrap">
                    {rec.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs bg-secondary rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      {getImpactIcon(rec.impact)}
                      <span>{rec.impact} impact</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Gauge size={14} />
                      <span>{rec.effort} effort</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Optimization Categories</h3>
            <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
              <RefreshCw size={16} />
              <span>Refresh Data</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {optimizationCategories.map((category) => (
              <div key={category.name} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <span className={`px-2 py-1 text-sm rounded ${category.color}`}>
                    {category.count} opportunities
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Avg. Savings per Process</span>
                    <span className="font-medium">${category.avgSavings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Implementation Difficulty</span>
                    <span className="font-medium capitalize">{category.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Potential Savings</span>
                    <span className="font-medium text-green-600">
                      ${(category.avgSavings * category.count).toLocaleString()}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Confidence Level</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-secondary rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              category.name === 'Automation' ? 'bg-green-500' :
                              category.name === 'Streamlining' ? 'bg-yellow-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${category.name === 'Automation' ? 95 : category.name === 'Streamlining' ? 88 : 82}%` }}
                          />
                        </div>
                        <span className="font-medium">
                          {category.name === 'Automation' ? '95%' : category.name === 'Streamlining' ? '88%' : '82%'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ROI Analysis Tab */}
      {activeTab === 'roi-analysis' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Return on Investment Analysis</h3>
            <div className="flex items-center gap-2">
              <select className="px-3 py-2 bg-background border border-input rounded-md text-sm">
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
                <option>Last Year</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
                <Download size={16} />
                <span>Export Report</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Cumulative Savings Projection</h3>
                <button className="text-sm text-primary hover:underline">View Details</button>
              </div>
              <div className="h-64 flex items-center justify-center bg-muted rounded">
                <p className="text-muted-foreground">Savings trend chart would be displayed here</p>
              </div>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">ROI by Category</h3>
                <button className="text-sm text-primary hover:underline">View Details</button>
              </div>
              <div className="h-64 flex items-center justify-center bg-muted rounded">
                <p className="text-muted-foreground">ROI breakdown chart would be displayed here</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Financial Impact Summary</h3>
              <button className="text-sm text-primary hover:underline">View Full Report</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg dark:bg-green-900/20">
                <p className="text-3xl font-bold text-green-600">${processMetrics.totalSavings.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Annual Savings</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                <p className="text-3xl font-bold text-blue-600">24 months</p>
                <p className="text-sm text-muted-foreground">Average Payback Period</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg dark:bg-purple-900/20">
                <p className="text-3xl font-bold text-purple-600">320%</p>
                <p className="text-sm text-muted-foreground">Average ROI</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Implementation Tab */}
      {activeTab === 'implementation' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Implementation Pipeline</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              <Plus size={16} />
              <span>New Implementation</span>
            </button>
          </div>
          
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-4">Active Implementations</h3>
            <div className="space-y-4">
              {optimizationRecommendations
                .filter(rec => rec.status === 'in_progress')
                .map((rec) => (
                  <div key={rec.id} className="flex flex-wrap items-center justify-between gap-4 p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground">{rec.processName}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-medium">Week 3 of 8</p>
                        <div className="w-24 bg-secondary rounded-full h-2 mt-1">
                          <div className="bg-primary h-2 rounded-full w-1/3" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded dark:bg-blue-900/30 dark:text-blue-400">
                          In Progress
                        </span>
                        <button className="p-2 hover:bg-accent rounded">
                          <Settings size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Resource Allocation</h3>
                <button className="text-sm text-primary hover:underline">Manage Resources</button>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Development Team</span>
                    <span className="font-medium">80% utilized</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full w-4/5" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Business Analysts</span>
                    <span className="font-medium">60% utilized</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-3/5" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Change Management</span>
                    <span className="font-medium">45% utilized</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full w-9/20" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Success Metrics</h3>
                <button className="text-sm text-primary hover:underline">View Details</button>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Completed Optimizations</span>
                  <span className="text-sm font-medium text-green-600">89 / 107</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                  <span className="text-sm font-medium text-green-600">92%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Avg. Implementation Time</span>
                  <span className="text-sm font-medium">6.2 weeks</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Customer Satisfaction</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-secondary rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-4/5" />
                      </div>
                      <span className="font-medium">4.7/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedRecommendation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{selectedRecommendation.title}</h2>
                <button 
                  onClick={() => setShowDetailModal(false)}
                  className="p-2 hover:bg-accent rounded-md"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Business Impact Analysis</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Current State</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Processing Time:</span>
                        <span>{selectedRecommendation.currentState.avgProcessingTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Manual Steps:</span>
                        <span>{selectedRecommendation.currentState.manualSteps}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Error Rate:</span>
                        <span>{selectedRecommendation.currentState.errorRate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cost per Process:</span>
                        <span>${selectedRecommendation.currentState.costPerProcess}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Proposed State</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Processing Time:</span>
                        <span className="text-green-600">{selectedRecommendation.proposedState.avgProcessingTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Manual Steps:</span>
                        <span className="text-green-600">{selectedRecommendation.proposedState.manualSteps}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Error Rate:</span>
                        <span className="text-green-600">{selectedRecommendation.proposedState.errorRate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cost per Process:</span>
                        <span className="text-green-600">${selectedRecommendation.proposedState.costPerProcess}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Implementation Details</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Required Resources:</p>
                    <ul className="text-sm space-y-1">
                      {selectedRecommendation.requiredResources.map((resource, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle size={14} className="text-green-600" />
                          {resource}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Technical Feasibility</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-secondary rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${selectedRecommendation.technicalFeasibility}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{selectedRecommendation.technicalFeasibility}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Change Management Risk</p>
                        <p className={`text-sm font-medium ${getRiskColor(selectedRecommendation.changeManagementRisk)}`}>
                          {selectedRecommendation.changeManagementRisk.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Business Value</h3>
                <p className="text-sm text-muted-foreground mb-4">{selectedRecommendation.businessValue}</p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg dark:bg-green-900/20">
                    <p className="text-lg font-bold text-green-600">${selectedRecommendation.savings.annualSavings.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Annual Savings</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                    <p className="text-lg font-bold text-blue-600">{selectedRecommendation.savings.timeReduction}</p>
                    <p className="text-xs text-muted-foreground">Time Reduction</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg dark:bg-purple-900/20">
                    <p className="text-lg font-bold text-purple-600">{selectedRecommendation.savings.errorReduction}</p>
                    <p className="text-xs text-muted-foreground">Error Reduction</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button 
                onClick={() => setShowDetailModal(false)}
                className="px-6 py-2 border border-input rounded-md hover:bg-accent"
              >
                Close
              </button>
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                Approve & Implement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}