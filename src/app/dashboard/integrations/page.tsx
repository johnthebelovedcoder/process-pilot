'use client'

import { useState } from 'react'
import { Link2, Plus, Settings, CheckCircle, XCircle, AlertTriangle, Zap, Globe, Mail, Slack, Database, Webhook, Key, RefreshCw, Search, Filter, Play, Pause, Edit3, Trash2 } from 'lucide-react'

export default function IntegrationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  const categories = [
    { id: 'all', name: 'All Integrations', count: 12 },
    { id: 'communication', name: 'Communication', count: 4 },
    { id: 'storage', name: 'Data & Storage', count: 3 },
    { id: 'notifications', name: 'Notifications', count: 3 },
    { id: 'webhooks', name: 'Webhooks', count: 2 }
  ]

  const availableIntegrations = [
    {
      id: 'slack',
      name: 'Slack',
      description: 'Send process notifications and updates to Slack channels',
      category: 'communication',
      icon: <Slack className="h-8 w-8 text-foreground" />,
      status: 'connected',
      configured: true,
      lastSync: '2024-01-15 14:30',
      features: ['Notifications', 'Status Updates', 'Alerts']
    },
    {
      id: 'email',
      name: 'Email Notifications',
      description: 'Send email alerts and reports for process events',
      category: 'notifications',
      icon: <Mail className="h-8 w-8 text-foreground" />,
      status: 'connected',
      configured: true,
      lastSync: '2024-01-15 15:45',
      features: ['Process Alerts', 'Reports', 'Status Updates']
    },
    {
      id: 'webhook',
      name: 'Webhook Endpoints',
      description: 'Configure custom webhook endpoints for process events',
      category: 'webhooks',
      icon: <Webhook className="h-8 w-8 text-foreground" />,
      status: 'connected',
      configured: true,
      lastSync: '2024-01-15 13:20',
      features: ['Custom Endpoints', 'Event Triggers', 'Payload Customization']
    },
    {
      id: 'database',
      name: 'Database Connection',
      description: 'Connect to external databases for data synchronization',
      category: 'storage',
      icon: <Database className="h-8 w-8 text-foreground" />,
      status: 'connected',
      configured: true,
      lastSync: '2024-01-15 12:10',
      features: ['Data Sync', 'Query Execution', 'Schema Mapping']
    },
    {
      id: 'api-gateway',
      name: 'API Gateway',
      description: 'Expose process APIs through managed gateway',
      category: 'webhooks',
      icon: <Globe className="h-8 w-8 text-foreground" />,
      status: 'disconnected',
      configured: false,
      lastSync: null,
      features: ['API Management', 'Rate Limiting', 'Authentication']
    }
  ]

  const integrationMetrics = {
    totalIntegrations: 12,
    activeIntegrations: 8,
    successfulSyncs: 456,
    failedSyncs: 12
  }

  const recentActivity = [
    {
      id: '1',
      integration: 'Slack',
      action: 'Process notification sent',
      timestamp: '2024-01-15 14:30:25',
      status: 'success',
      details: 'Invoice processing completed notification sent to #finance channel'
    },
    {
      id: '2',
      integration: 'Email Notifications',
      action: 'Weekly report sent',
      timestamp: '2024-01-15 14:15:10',
      status: 'success',
      details: 'Process performance report sent to management team'
    },
    {
      id: '3',
      integration: 'Webhook Endpoints',
      action: 'Event trigger failed',
      timestamp: '2024-01-15 13:45:30',
      status: 'error',
      details: 'Failed to trigger webhook for process completion - endpoint unreachable'
    },
    {
      id: '4',
      integration: 'Database Connection',
      action: 'Data synchronization',
      timestamp: '2024-01-15 12:10:15',
      status: 'success',
      details: 'Synchronized 1,247 process records to external database'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100'
      case 'disconnected': return 'text-red-600 bg-red-100'
      case 'error': return 'text-red-600 bg-red-100'
      case 'success': return 'text-green-600 bg-green-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'disconnected': return <XCircle className="h-5 w-5 text-red-600" />
      case 'error': return <XCircle className="h-5 w-5 text-red-600" />
      case 'success': return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      default: return <AlertTriangle className="h-5 w-5 text-gray-600" />
    }
  }

  const filteredIntegrations = availableIntegrations.filter(integration => {
    const matchesCategory = selectedCategory === 'all' || integration.category === selectedCategory
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Integration Hub</h1>
          <p className="text-muted-foreground mt-2">Connect ProcessPilot with external services and APIs</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="border border-input hover:bg-accent px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Key className="h-4 w-4" />
            <span>API Keys</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Integration</span>
          </button>
        </div>
      </div>

      {/* Integration Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Link2 className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Total Integrations</p>
              <p className="text-2xl font-bold text-foreground">{integrationMetrics.totalIntegrations}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-foreground">{integrationMetrics.activeIntegrations}</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-1" />
            <span className="text-sm">{Math.round((integrationMetrics.activeIntegrations / integrationMetrics.totalIntegrations) * 100)}% connected</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Zap className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Successful Syncs</p>
              <p className="text-2xl font-bold text-foreground">{integrationMetrics.successfulSyncs.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <Zap className="h-4 w-4 mr-1" />
            <span className="text-sm">+12% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Failed Syncs</p>
              <p className="text-2xl font-bold text-foreground">{integrationMetrics.failedSyncs}</p>
            </div>
          </div>
          <div className="flex items-center text-red-600">
            <AlertTriangle className="h-4 w-4 mr-1" />
            <span className="text-sm">{((integrationMetrics.failedSyncs / (integrationMetrics.successfulSyncs + integrationMetrics.failedSyncs)) * 100).toFixed(1)}% error rate</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold text-foreground mb-3">Categories</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-sm ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <span>{category.name}</span>
                <span className="text-xs bg-muted px-2 py-1 rounded-full">{category.count}</span>
              </button>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t border-border">
            <h3 className="font-semibold text-foreground mb-3">Status</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm">
                <span>Connected</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">8</span>
              </button>
              <button className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm">
                <span>Disconnected</span>
                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">2</span>
              </button>
              <button className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm">
                <span>Needs Configuration</span>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">2</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 bg-card border border-border rounded-lg p-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search integrations by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
              />
            </div>
            <button className="px-4 py-2 border border-input rounded-lg hover:bg-accent flex items-center gap-2 transition-colors">
              <Filter className="h-4 w-4" />
              <span>Advanced Filters</span>
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-colors">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>

          {/* Integrations Grid */}
          <div className="grid gap-4">
            {filteredIntegrations.map((integration) => (
              <div key={integration.id} className="bg-card border border-border rounded-lg p-6 hover:border-border hover:shadow-md transition-all">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-muted p-3 rounded-lg">
                      {integration.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{integration.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(integration.status)}`}>
                          {integration.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{integration.description}</p>
                      
                      {integration.lastSync && (
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <RefreshCw className="h-3 w-3" />
                          <span>Last sync: {new Date(integration.lastSync).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {integration.status === 'connected' ? (
                      <>
                        <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                          <Settings className="h-4 w-4" />
                        </button>
                        <button className="p-2 border border-input hover:bg-accent rounded-lg transition-colors">
                          <Pause className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <button className="bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                        <Link2 className="h-4 w-4" />
                        <span>Connect</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {integration.features.map((feature) => (
                    <span key={feature} className="px-2 py-1 text-xs bg-muted text-foreground rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                
                {integration.status === 'connected' && (
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <span>Configured: {integration.configured ? 'Yes' : 'No'}</span>
                    <span className="flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      <span>Features: {integration.features.length}</span>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
            <button className="p-2 hover:bg-accent/50 rounded-lg">
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg hover:bg-accent/50 transition-colors">
                <div className="mt-1">
                  {getStatusIcon(activity.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-medium text-foreground">{activity.integration}</h3>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(activity.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.details}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t border-border text-center">
            <button className="text-sm text-primary hover:underline">
              View All Activity Logs
            </button>
          </div>
        </div>
      </div>

      {/* Quick Setup Guide */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="flex flex-wrap items-start gap-4">
          <Zap className="h-8 w-8 text-blue-600 mt-1" />
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Quick Integration Setup</h3>
            <p className="text-blue-800 mb-4">
              Get started with basic integrations in just a few steps:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-blue-700">Configure API keys and credentials</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-blue-700">Set up event triggers and notifications</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-blue-700">Test connections and validate setup</span>
              </div>
            </div>
            <div className="mt-4">
              <button className="text-sm text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1">
                <span>View detailed setup guide</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}