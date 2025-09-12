'use client'

import { useState, useEffect } from 'react'
import { 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  TrendingUp,
  TrendingDown,
  Eye,
  Bell,
  Settings,
  RefreshCw,
  Filter,
  Search,
  Download,
  Play,
  Pause,
  Square,
  BarChart3,
  PieChart,
  LineChart,
  Gauge,
  Users,
  Server,
  Database,
  Wifi,
  Cpu,
  HardDrive,
  Memory,
  Network,
  Globe,
  Shield,
  Target,
  AlertCircle,
  XCircle,
  Plus,
  Minus,
  X,
  Calendar,
  Timer,
  ThermometerSun,
  Battery,
  Signal,
  WifiOff,
  Smartphone,
  Monitor,
  Headphones,
  ExternalLink,
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Flag
} from 'lucide-react'

const systemMetrics = {
  processEngine: {
    status: 'healthy',
    responseTime: 120,
    throughput: 2847,
    errorRate: 0.12,
    uptime: 99.94,
    memory: 68.2,
    cpu: 45.8,
    activeProcesses: 1247,
    queuedTasks: 23,
    completedToday: 8934
  },
  database: {
    status: 'healthy',
    connections: 145,
    maxConnections: 500,
    queryTime: 8.5,
    deadlocks: 0,
    size: '2.4 TB',
    growth: '+125 GB/month',
    backupStatus: 'completed',
    lastBackup: '2024-08-27T02:00:00Z'
  },
  api: {
    status: 'degraded',
    requests: 45621,
    successRate: 97.8,
    avgLatency: 245,
    p95Latency: 890,
    p99Latency: 2100,
    activeConnections: 892,
    rateLimitHits: 156,
    authFailures: 23
  },
  integrations: {
    status: 'healthy',
    activeConnections: 47,
    totalIntegrations: 52,
    dataSync: 'current',
    lastSync: '2024-08-27T10:15:00Z',
    syncErrors: 2,
    bandwidth: '2.8 Gbps',
    webhookDeliveries: 99.1
  }
}

const activeAlerts = [
  {
    id: 'alert-001',
    severity: 'critical',
    title: 'API Response Time Spike',
    description: 'API response times have exceeded 2s threshold for the past 10 minutes',
    component: 'API Gateway',
    startTime: '2024-08-27T09:45:00Z',
    affectedProcesses: 23,
    status: 'active',
    assignee: 'DevOps Team',
    actions: ['Scale API instances', 'Check database connections', 'Review logs'],
    relatedMetrics: ['api_latency', 'database_connections'],
    escalationLevel: 2,
    impactScore: 85
  },
  {
    id: 'alert-002',
    severity: 'warning',
    title: 'High Memory Usage - Process Engine',
    description: 'Process engine memory usage at 68% and trending upward',
    component: 'Process Engine',
    startTime: '2024-08-27T09:30:00Z',
    affectedProcesses: 0,
    status: 'acknowledged',
    assignee: 'System Admin',
    actions: ['Monitor memory usage', 'Prepare for scaling', 'Clear cache if needed'],
    relatedMetrics: ['memory_usage', 'active_processes'],
    escalationLevel: 1,
    impactScore: 35
  },
  {
    id: 'alert-003',
    severity: 'info',
    title: 'Scheduled Maintenance Window',
    description: 'Database maintenance scheduled for tonight at 2 AM EST',
    component: 'Database',
    startTime: '2024-08-28T02:00:00Z',
    affectedProcesses: 'All',
    status: 'scheduled',
    assignee: 'Database Team',
    actions: ['Notify users', 'Prepare rollback plan', 'Monitor post-maintenance'],
    relatedMetrics: [],
    escalationLevel: 0,
    impactScore: 0
  }
]

const processPerformance = [
  {
    processId: 'proc-001',
    name: 'Invoice Approval Workflow',
    status: 'healthy',
    instances: 245,
    avgDuration: '2.1 hours',
    successRate: 98.5,
    errorRate: 1.5,
    sla: '4 hours',
    slaViolations: 3,
    throughputToday: 187,
    bottlenecks: ['Manual Review Step'],
    lastUpdate: '2024-08-27T10:25:00Z',
    trend: 'improving'
  },
  {
    processId: 'proc-002',
    name: 'Customer Onboarding',
    status: 'warning',
    instances: 89,
    avgDuration: '3.2 hours',
    successRate: 94.2,
    errorRate: 5.8,
    sla: '24 hours',
    slaViolations: 8,
    throughputToday: 67,
    bottlenecks: ['Document Verification', 'Credit Check'],
    lastUpdate: '2024-08-27T10:20:00Z',
    trend: 'declining'
  },
  {
    processId: 'proc-003',
    name: 'Order Processing',
    status: 'healthy',
    instances: 456,
    avgDuration: '45 minutes',
    successRate: 99.1,
    errorRate: 0.9,
    sla: '2 hours',
    slaViolations: 1,
    throughputToday: 523,
    bottlenecks: [],
    lastUpdate: '2024-08-27T10:30:00Z',
    trend: 'stable'
  }
]

const slaMetrics = [
  {
    process: 'Invoice Approval',
    target: '4 hours',
    current: '2.1 hours',
    compliance: 97.2,
    violations: 3,
    trend: 'up'
  },
  {
    process: 'Customer Onboarding',
    target: '24 hours',
    current: '3.2 hours',
    compliance: 92.8,
    violations: 8,
    trend: 'down'
  },
  {
    process: 'Order Processing',
    target: '2 hours',
    current: '45 minutes',
    compliance: 99.5,
    violations: 1,
    trend: 'stable'
  }
]

const userActivityMetrics = {
  activeUsers: 1247,
  peakUsers: 1856,
  sessionDuration: '24.5 minutes',
  bounceRate: 12.3,
  concurrentSessions: 892,
  topProcesses: [
    { name: 'Invoice Approval', users: 245 },
    { name: 'Order Processing', users: 189 },
    { name: 'Customer Support', users: 156 }
  ],
  geographicDistribution: [
    { region: 'North America', users: 567, percentage: 45.5 },
    { region: 'Europe', users: 398, percentage: 31.9 },
    { region: 'Asia Pacific', users: 282, percentage: 22.6 }
  ]
}

export default function RealTimeMonitoringPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h')
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [showAlertModal, setShowAlertModal] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setCurrentTime(new Date())
        // In a real app, this would trigger data refresh
      }, refreshInterval * 1000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh, refreshInterval])

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-green-600'
      case 'warning': return 'text-yellow-600'
      case 'critical': return 'text-red-600'
      case 'degraded': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="text-green-600" size={16} />
      case 'warning': return <AlertTriangle className="text-yellow-600" size={16} />
      case 'critical': return <XCircle className="text-red-600" size={16} />
      case 'degraded': return <AlertCircle className="text-orange-600" size={16} />
      default: return <Clock className="text-gray-600" size={16} />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'info': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving':
      case 'up': return <TrendingUp className="text-green-600" size={14} />
      case 'declining':
      case 'down': return <TrendingDown className="text-red-600" size={14} />
      default: return <Activity className="text-gray-600" size={14} />
    }
  }

  const formatUptime = (uptime) => {
    return `${uptime.toFixed(2)}%`
  }

  const formatDuration = (ms) => {
    if (ms < 1000) return `${ms}ms`
    if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
    return `${(ms / 60000).toFixed(1)}m`
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Real-time Process Monitoring</h1>
            <p className="text-muted-foreground">
              Monitor system health, process performance, and SLA compliance in real-time
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="px-3 py-2 bg-background border border-input rounded-md"
            >
              <option value="1h">Last Hour</option>
              <option value="4h">Last 4 Hours</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
            </select>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`p-2 rounded-md ${
                  autoRefresh 
                    ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400'
                }`}
              >
                <RefreshCw size={16} className={autoRefresh ? 'animate-spin' : ''} />
              </button>
              {autoRefresh && (
                <select
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className="px-2 py-1 text-sm bg-background border border-input rounded-md"
                >
                  <option value={10}>10s</option>
                  <option value={30}>30s</option>
                  <option value={60}>1m</option>
                  <option value={300}>5m</option>
                </select>
              )}
            </div>
            
            <div className="text-sm text-muted-foreground">
              Last updated: {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* System Health Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Cpu className={getStatusColor(systemMetrics.processEngine.status)} size={24} />
              <div>
                <p className="font-semibold">Process Engine</p>
                <p className="text-sm text-muted-foreground">Core processing</p>
              </div>
            </div>
            {getStatusIcon(systemMetrics.processEngine.status)}
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Response Time:</span>
              <span className="font-medium">{systemMetrics.processEngine.responseTime}ms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Throughput:</span>
              <span className="font-medium">{systemMetrics.processEngine.throughput}/hr</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Error Rate:</span>
              <span className="font-medium">{systemMetrics.processEngine.errorRate}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Active Processes:</span>
              <span className="font-medium">{systemMetrics.processEngine.activeProcesses}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">CPU Usage</span>
              <span className="font-medium">{systemMetrics.processEngine.cpu}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 mt-1">
              <div
                className={`h-2 rounded-full ${
                  systemMetrics.processEngine.cpu > 80 ? 'bg-red-500' :
                  systemMetrics.processEngine.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${systemMetrics.processEngine.cpu}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Database className={getStatusColor(systemMetrics.database.status)} size={24} />
              <div>
                <p className="font-semibold">Database</p>
                <p className="text-sm text-muted-foreground">Data storage</p>
              </div>
            </div>
            {getStatusIcon(systemMetrics.database.status)}
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Connections:</span>
              <span className="font-medium">{systemMetrics.database.connections}/{systemMetrics.database.maxConnections}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Query Time:</span>
              <span className="font-medium">{systemMetrics.database.queryTime}ms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Size:</span>
              <span className="font-medium">{systemMetrics.database.size}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Backup Status:</span>
              <span className="font-medium text-green-600">{systemMetrics.database.backupStatus}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Growth Rate</span>
              <span className="font-medium">{systemMetrics.database.growth}</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Globe className={getStatusColor(systemMetrics.api.status)} size={24} />
              <div>
                <p className="font-semibold">API Gateway</p>
                <p className="text-sm text-muted-foreground">External access</p>
              </div>
            </div>
            {getStatusIcon(systemMetrics.api.status)}
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Success Rate:</span>
              <span className="font-medium">{systemMetrics.api.successRate}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Avg Latency:</span>
              <span className="font-medium">{systemMetrics.api.avgLatency}ms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Active Connections:</span>
              <span className="font-medium">{systemMetrics.api.activeConnections}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Rate Limit Hits:</span>
              <span className="font-medium">{systemMetrics.api.rateLimitHits}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">P95 Latency</span>
              <span className="font-medium">{systemMetrics.api.p95Latency}ms</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Network className={getStatusColor(systemMetrics.integrations.status)} size={24} />
              <div>
                <p className="font-semibold">Integrations</p>
                <p className="text-sm text-muted-foreground">External systems</p>
              </div>
            </div>
            {getStatusIcon(systemMetrics.integrations.status)}
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Active:</span>
              <span className="font-medium">{systemMetrics.integrations.activeConnections}/{systemMetrics.integrations.totalIntegrations}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Sync Status:</span>
              <span className="font-medium text-green-600">Current</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Webhook Success:</span>
              <span className="font-medium">{systemMetrics.integrations.webhookDeliveries}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Sync Errors:</span>
              <span className="font-medium">{systemMetrics.integrations.syncErrors}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Bandwidth</span>
              <span className="font-medium">{systemMetrics.integrations.bandwidth}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.filter(alert => alert.status === 'active').length > 0 && (
        <div className="bg-card p-6 rounded-lg border border-red-200 dark:border-red-800 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Bell className="text-red-600" size={20} />
              <h3 className="text-lg font-semibold">Active Alerts</h3>
              <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded dark:bg-red-900/30 dark:text-red-400">
                {activeAlerts.filter(alert => alert.status === 'active').length} active
              </span>
            </div>
            <button className="text-sm text-primary hover:underline">View All Alerts</button>
          </div>
          
          <div className="space-y-3">
            {activeAlerts.filter(alert => alert.status === 'active').map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.severity === 'critical' ? 'bg-red-500 animate-pulse' :
                    alert.severity === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <p className="font-medium">{alert.title}</p>
                      <span className={`px-2 py-1 text-xs rounded ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                      <span className="px-2 py-1 text-xs bg-muted text-foreground rounded">
                        {alert.component}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {new Date(alert.startTime).toLocaleTimeString()}
                  </span>
                  <button 
                    onClick={() => {
                      setSelectedAlert(alert)
                      setShowAlertModal(true)
                    }}
                    className="flex items-center gap-1 px-3 py-1 border border-input rounded-md hover:bg-accent text-sm"
                  >
                    <Eye size={14} />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mb-6">
        <div className="flex gap-6 border-b border-border">
          {['overview', 'process-health', 'sla-monitoring', 'user-activity', 'system-resources'].map((tab) => (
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="text-blue-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{systemMetrics.processEngine.activeProcesses}</p>
                  <p className="text-sm text-muted-foreground">Active Processes</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-green-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">96.8%</p>
                  <p className="text-sm text-muted-foreground">Overall SLA Compliance</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Users className="text-purple-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{userActivityMetrics.activeUsers}</p>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="text-orange-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{systemMetrics.processEngine.completedToday}</p>
                  <p className="text-sm text-muted-foreground">Completed Today</p>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold mb-4">System Performance</h3>
              <div className="h-64 flex items-center justify-center bg-muted rounded">
                <p className="text-muted-foreground">Real-time performance chart would be displayed here</p>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold mb-4">Process Throughput</h3>
              <div className="h-64 flex items-center justify-center bg-muted rounded">
                <p className="text-muted-foreground">Throughput trend chart would be displayed here</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Process Health Tab */}
      {activeTab === 'process-health' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Process Health Status</h3>
            <div className="flex items-center gap-2">
              <select className="px-3 py-2 bg-background border border-input rounded-md text-sm">
                <option>All Processes</option>
                <option>Healthy Only</option>
                <option>Warning Only</option>
                <option>Critical Only</option>
              </select>
              <button className="flex items-center gap-1 px-3 py-2 border border-input rounded-md hover:bg-accent text-sm">
                <Download size={14} />
                <span>Export</span>
              </button>
            </div>
          </div>
          
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-medium">Process Name</th>
                    <th className="text-left p-4 font-medium">Status</th>
                    <th className="text-left p-4 font-medium">Instances</th>
                    <th className="text-left p-4 font-medium">Avg Duration</th>
                    <th className="text-left p-4 font-medium">Success Rate</th>
                    <th className="text-left p-4 font-medium">SLA Violations</th>
                    <th className="text-left p-4 font-medium">Trend</th>
                    <th className="text-left p-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {processPerformance.map((process) => (
                    <tr key={process.processId} className="border-b border-border hover:bg-accent/50">
                      <td className="p-4">
                        <div>
                          <p className="font-medium">{process.name}</p>
                          <p className="text-sm text-muted-foreground">{process.processId}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(process.status)}
                          <span className={`text-sm font-medium ${getStatusColor(process.status)}`}>
                            {process.status}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">{process.instances}</td>
                      <td className="p-4">{process.avgDuration}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-secondary rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                process.successRate >= 95 ? 'bg-green-500' :
                                process.successRate >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${process.successRate}%` }}
                            />
                          </div>
                          <span className="text-sm">{process.successRate}%</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={process.slaViolations > 5 ? 'text-red-600' : 'text-green-600'}>
                          {process.slaViolations}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          {getTrendIcon(process.trend)}
                          <span className="text-sm capitalize">{process.trend}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <button className="flex items-center gap-1 px-2 py-1 border border-input rounded text-xs hover:bg-accent">
                          <Settings size={12} />
                          <span>Configure</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SLA Monitoring Tab */}
      {activeTab === 'sla-monitoring' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">SLA Performance Monitoring</h3>
            <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
              <Download size={16} />
              <span>Export Report</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {slaMetrics.map((sla, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">{sla.process}</h4>
                  {getTrendIcon(sla.trend)}
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Compliance</span>
                      <span className="font-medium">{sla.compliance}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          sla.compliance >= 95 ? 'bg-green-500' :
                          sla.compliance >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${sla.compliance}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Target</p>
                      <p className="font-medium">{sla.target}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Current</p>
                      <p className="font-medium">{sla.current}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="text-muted-foreground">Violations</p>
                      <p className={`font-medium ${sla.violations > 5 ? 'text-red-600' : 'text-green-600'}`}>
                        {sla.violations}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <p className={`font-medium ${
                        sla.compliance >= 95 ? 'text-green-600' :
                        sla.compliance >= 90 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {sla.compliance >= 95 ? 'Excellent' : sla.compliance >= 90 ? 'Good' : 'Needs Attention'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">SLA Performance Trends</h3>
              <div className="flex items-center gap-2">
                <select className="px-3 py-2 bg-background border border-input rounded-md text-sm">
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
            </div>
            <div className="h-64 flex items-center justify-center bg-muted rounded">
              <p className="text-muted-foreground">SLA compliance trends chart would be displayed here</p>
            </div>
          </div>
        </div>
      )}

      {/* User Activity Tab */}
      {activeTab === 'user-activity' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">User Activity Metrics</h3>
            <div className="flex items-center gap-2">
              <select className="px-3 py-2 bg-background border border-input rounded-md text-sm">
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
                <Download size={16} />
                <span>Export Data</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Users className="text-blue-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{userActivityMetrics.activeUsers}</p>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="text-green-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{userActivityMetrics.peakUsers}</p>
                  <p className="text-sm text-muted-foreground">Peak Users Today</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-purple-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{userActivityMetrics.sessionDuration}</p>
                  <p className="text-sm text-muted-foreground">Avg Session</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="text-orange-600" size={24} />
                <div>
                  <p className="text-2xl font-bold">{userActivityMetrics.concurrentSessions}</p>
                  <p className="text-sm text-muted-foreground">Concurrent Sessions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Most Active Processes</h3>
                <button className="text-sm text-primary hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {userActivityMetrics.topProcesses.map((process, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{process.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${(process.users / userActivityMetrics.activeUsers) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-8 text-right">{process.users}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Geographic Distribution</h3>
                <button className="text-sm text-primary hover:underline">View Map</button>
              </div>
              <div className="space-y-4">
                {userActivityMetrics.geographicDistribution.map((region, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{region.region}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${region.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-8 text-right">{region.users}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Resources Tab */}
      {activeTab === 'system-resources' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold mb-4">CPU & Memory Usage</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>CPU Usage</span>
                    <span>{systemMetrics.processEngine.cpu}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        systemMetrics.processEngine.cpu > 80 ? 'bg-red-500' :
                        systemMetrics.processEngine.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${systemMetrics.processEngine.cpu}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Memory Usage</span>
                    <span>{systemMetrics.processEngine.memory}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        systemMetrics.processEngine.memory > 80 ? 'bg-red-500' :
                        systemMetrics.processEngine.memory > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${systemMetrics.processEngine.memory}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold mb-4">Database Performance</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Connection Pool:</span>
                  <span className="font-medium">
                    {systemMetrics.database.connections}/{systemMetrics.database.maxConnections}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Query Time:</span>
                  <span className="font-medium">{systemMetrics.database.queryTime}ms</span>
                </div>
                <div className="flex justify-between">
                  <span>Deadlocks:</span>
                  <span className="font-medium text-green-600">{systemMetrics.database.deadlocks}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Backup:</span>
                  <span className="font-medium">
                    {new Date(systemMetrics.database.lastBackup).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-4">Resource Usage Over Time</h3>
            <div className="h-64 flex items-center justify-center bg-muted rounded">
              <p className="text-muted-foreground">Resource usage timeline chart would be displayed here</p>
            </div>
          </div>
        </div>
      )}

      {/* Alert Detail Modal */}
      {showAlertModal && selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-3xl">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-semibold">{selectedAlert.title}</h2>
                  <span className={`px-2 py-1 text-xs rounded ${getSeverityColor(selectedAlert.severity)}`}>
                    {selectedAlert.severity}
                  </span>
                </div>
                <button 
                  onClick={() => {
                    setShowAlertModal(false)
                    setSelectedAlert(null)
                  }}
                  className="p-2 hover:bg-accent rounded-md"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground">{selectedAlert.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Alert Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Component:</span>
                      <span>{selectedAlert.component}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Started:</span>
                      <span>{new Date(selectedAlert.startTime).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Assignee:</span>
                      <span>{selectedAlert.assignee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Impact Score:</span>
                      <span className="font-medium">{selectedAlert.impactScore}/100</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Impact</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Affected Processes:</span>
                      <span>{selectedAlert.affectedProcesses}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Escalation Level:</span>
                      <span>{selectedAlert.escalationLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="capitalize">{selectedAlert.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Recommended Actions</h3>
                <ul className="space-y-1">
                  {selectedAlert.actions.map((action, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button 
                onClick={() => {
                  setShowAlertModal(false)
                  setSelectedAlert(null)
                }}
                className="px-6 py-2 border border-input rounded-md hover:bg-accent"
              >
                Close
              </button>
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                Acknowledge Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}