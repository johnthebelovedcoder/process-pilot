import { useState } from 'react'
import { 
  Activity, 
  TrendingUp, 
  Users, 
  Clock, 
  Zap, 
  FileText, 
  BarChart3, 
  Database,
  CheckCircle,
  AlertCircle,
  Calendar,
  Target
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function DashboardOverview() {
  const [timeRange, setTimeRange] = useState('30d')

  // Mock data based on PRD requirements
  const metrics = [
    {
      title: 'Processes Discovered',
      value: '142',
      change: '+12%',
      icon: Activity,
      description: 'Total business processes mapped'
    },
    {
      title: 'Optimization Opportunities',
      value: '28',
      change: '+5',
      icon: TrendingUp,
      description: 'AI-identified improvement areas'
    },
    {
      title: 'Active Users',
      value: '42',
      change: '+8%',
      icon: Users,
      description: 'Team members using ProcessPilot'
    },
    {
      title: 'Avg. Process Time',
      value: '2.4h',
      change: '-15%',
      icon: Clock,
      description: 'Average time per process cycle'
    }
  ]

  const recentActivities = [
    {
      id: 1,
      title: 'New process discovered',
      description: 'Customer Onboarding workflow mapped',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: 2,
      title: 'Optimization recommended',
      description: 'Invoice Processing efficiency boost',
      time: '5 hours ago',
      status: 'info'
    },
    {
      id: 3,
      title: 'Documentation updated',
      description: 'HR Policies process revised',
      time: '1 day ago',
      status: 'success'
    },
    {
      id: 4,
      title: 'Compliance check',
      description: 'Finance procedures validated',
      time: '2 days ago',
      status: 'warning'
    }
  ]

  const quickActions = [
    {
      title: 'Discover Processes',
      description: 'Start new process discovery',
      icon: Activity,
      action: 'discover'
    },
    {
      title: 'View Documentation',
      description: 'Access process documentation',
      icon: FileText,
      action: 'documentation'
    },
    {
      title: 'Optimize Workflows',
      description: 'Apply AI recommendations',
      icon: Zap,
      action: 'optimize'
    },
    {
      title: 'Run Analytics',
      description: 'View process performance',
      icon: BarChart3,
      action: 'analytics'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">ProcessPilot Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            AI-powered business process intelligence platform
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-input rounded-md bg-background text-foreground"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const isPositive = metric.change.startsWith('+')
          
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {metric.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.description}
                </p>
                <div className={`text-xs mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change} from previous period
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <p className="text-sm text-muted-foreground">
                Jumpstart your process improvement journey
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <div 
                      key={action.title}
                      className="flex items-start gap-3 p-4 border border-border rounded-lg hover:bg-accent cursor-pointer transition-colors"
                    >
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{action.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`mt-1 w-2 h-2 rounded-full ${
                      activity.status === 'success' ? 'bg-green-500' :
                      activity.status === 'warning' ? 'bg-yellow-500' :
                      'bg-blue-500'
                    }`} />
                    <div className="flex-1">
                      <h3 className="font-medium">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Process Insights */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Process Insights</CardTitle>
              <p className="text-sm text-muted-foreground">
                AI-powered recommendations
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <Target className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Optimize Invoice Processing</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Reduce processing time by 23% with automated approval workflows
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Compliance Check Passed</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      HR Onboarding process meets all regulatory requirements
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Bottleneck Detected</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Customer Support ticket resolution delayed by 32%
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>System Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Process Discovery</span>
                <span className="text-sm text-green-600">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">AI Engine</span>
                <span className="text-sm text-green-600">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Data Processing</span>
                <span className="text-sm text-green-600">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Last Update</span>
                <span className="text-sm text-muted-foreground">2 min ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}