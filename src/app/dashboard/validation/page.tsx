'use client'

import { useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Shield, Play, Pause, Settings, RefreshCw, FileText, Clock, Users, Zap, Filter, Search, Eye, Edit3 } from 'lucide-react'

export default function ValidationPage() {
  const [selectedProcess, setSelectedProcess] = useState('all')
  const [validationStatus, setValidationStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const validationRules = [
    {
      id: '1',
      name: 'SLA Compliance Check',
      description: 'Ensures all processes meet defined Service Level Agreements',
      category: 'Performance',
      severity: 'High',
      enabled: true,
      lastRun: '2024-01-15 14:30',
      status: 'active',
      passRate: 87.5
    },
    {
      id: '2',
      name: 'Data Quality Validation',
      description: 'Validates data integrity and completeness in process inputs/outputs',
      category: 'Quality',
      severity: 'High',
      enabled: true,
      lastRun: '2024-01-15 12:15',
      status: 'active',
      passRate: 94.2
    },
    {
      id: '3',
      name: 'Approval Chain Verification',
      description: 'Verifies proper approval workflows are followed',
      category: 'Compliance',
      severity: 'Medium',
      enabled: true,
      lastRun: '2024-01-15 10:45',
      status: 'active',
      passRate: 98.1
    },
    {
      id: '4',
      name: 'Security Protocol Check',
      description: 'Ensures security protocols and access controls are maintained',
      category: 'Security',
      severity: 'High',
      enabled: true,
      lastRun: '2024-01-15 09:20',
      status: 'warning',
      passRate: 76.8
    },
    {
      id: '5',
      name: 'Resource Utilization Check',
      description: 'Monitors resource usage and identifies optimization opportunities',
      category: 'Performance',
      severity: 'Low',
      enabled: false,
      lastRun: '2024-01-14 16:30',
      status: 'inactive',
      passRate: 91.3
    }
  ]

  const processValidations = [
    {
      process: 'Invoice Processing',
      status: 'passed',
      score: 92,
      issues: 2,
      lastValidated: '2024-01-15 14:30',
      rules: ['SLA Compliance', 'Data Quality', 'Approval Chain'],
      criticalIssues: 0,
      warningIssues: 2,
      infoIssues: 1
    },
    {
      process: 'Employee Onboarding',
      status: 'passed',
      score: 96,
      issues: 1,
      lastValidated: '2024-01-15 13:45',
      rules: ['Data Quality', 'Security Protocol', 'Approval Chain'],
      criticalIssues: 0,
      warningIssues: 1,
      infoIssues: 0
    },
    {
      process: 'Customer Support Ticket',
      status: 'warning',
      score: 78,
      issues: 5,
      lastValidated: '2024-01-15 12:20',
      rules: ['SLA Compliance', 'Data Quality'],
      criticalIssues: 1,
      warningIssues: 3,
      infoIssues: 1
    },
    {
      process: 'Purchase Order Approval',
      status: 'failed',
      score: 64,
      issues: 8,
      lastValidated: '2024-01-15 11:10',
      rules: ['Security Protocol', 'Approval Chain', 'SLA Compliance'],
      criticalIssues: 3,
      warningIssues: 4,
      infoIssues: 1
    },
    {
      process: 'Expense Reporting',
      status: 'passed',
      score: 89,
      issues: 3,
      lastValidated: '2024-01-15 10:30',
      rules: ['Data Quality', 'Approval Chain'],
      criticalIssues: 0,
      warningIssues: 2,
      infoIssues: 1
    }
  ]

  const validationMetrics = {
    totalRules: 12,
    activeRules: 8,
    passRate: 84.7,
    criticalIssues: 4
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'passed': return 'text-green-600 bg-green-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      case 'failed': return 'text-red-600 bg-red-100'
      case 'active': return 'text-green-600 bg-green-100'
      case 'inactive': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-red-600 bg-red-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 75) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'passed': return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'failed': return <XCircle className="h-5 w-5 text-red-600" />
      default: return <AlertTriangle className="h-5 w-5 text-gray-600" />
    }
  }

  const filteredValidations = processValidations.filter(validation => {
    const matchesSearch = validation.process.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = validationStatus === 'all' || validation.status === validationStatus
    const matchesProcess = selectedProcess === 'all' || validation.process === selectedProcess
    return matchesSearch && matchesStatus && matchesProcess
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Process Validation</h1>
          <p className="text-muted-foreground mt-2">Ensure process quality and compliance through automated validation checks</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="border border-input hover:bg-accent px-4 py-2 rounded-lg flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Configure Rules</span>
          </button>
          <button className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2">
            <Play className="h-4 w-4" />
            <span>Run Validation</span>
          </button>
        </div>
      </div>

      {/* Validation Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Shield className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Total Rules</p>
              <p className="text-2xl font-bold text-foreground">{validationMetrics.totalRules}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Active Rules</p>
              <p className="text-2xl font-bold text-foreground">{validationMetrics.activeRules}</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Zap className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Overall Pass Rate</p>
              <p className="text-2xl font-bold text-foreground">{validationMetrics.passRate}%</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-1" />
            <span className="text-sm">+3.2% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Critical Issues</p>
              <p className="text-2xl font-bold text-foreground">{validationMetrics.criticalIssues}</p>
            </div>
          </div>
          <div className="flex items-center text-red-600">
            <AlertTriangle className="h-4 w-4 mr-1" />
            <span className="text-sm">Requires attention</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Validation Rules */}
        <div className="lg:col-span-2 bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Validation Rules</h2>
              <button className="p-2 hover:bg-accent/50 rounded-lg">
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {validationRules.map((rule) => (
                <div key={rule.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-foreground">{rule.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(rule.severity)}`}>
                          {rule.severity}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(rule.status)}`}>
                          {rule.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{rule.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <FileText className="h-4 w-4" />
                          <span>{rule.category}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>Last run: {new Date(rule.lastRun).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Pass Rate</p>
                        <p className={`text-lg font-bold ${getScoreColor(rule.passRate)}`}>
                          {rule.passRate}%
                        </p>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <button className="p-1 border border-input hover:bg-accent rounded">
                          <Play className="h-3 w-3" />
                        </button>
                        <button className="p-1 border border-input hover:bg-accent rounded">
                          <Edit3 className="h-3 w-3" />
                        </button>
                        <button className="p-1 border border-input hover:bg-accent rounded">
                          <Eye className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">Enabled:</span>
                      <div className={`w-4 h-4 rounded-full ${rule.enabled ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    </div>
                    <div className="w-full max-w-xs mx-4">
                      <div className="w-full bg-muted rounded-full h-1">
                        <div 
                          className={`h-1 rounded-full transition-all duration-300 ${
                            rule.passRate >= 90 ? 'bg-green-500' :
                            rule.passRate >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${rule.passRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-card rounded-lg shadow-sm border border-border">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
            </div>
            
            <div className="p-6 space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 p-3 bg-primary hover:bg-primary/80 text-primary-foreground rounded-lg">
                <Play className="h-4 w-4" />
                <span>Run All Validations</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 p-3 border border-input rounded-lg hover:bg-accent">
                <Settings className="h-4 w-4" />
                <span>Configure Rules</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 p-3 border border-input rounded-lg hover:bg-accent">
                <FileText className="h-4 w-4" />
                <span>View Report</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 p-3 border border-input rounded-lg hover:bg-accent">
                <RefreshCw className="h-4 w-4" />
                <span>Schedule Validation</span>
              </button>
            </div>
          </div>

          <div className="bg-card rounded-lg shadow-sm border border-border">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Validation Summary</h3>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Passed</span>
                  </div>
                  <span className="font-semibold text-green-600">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm">Warning</span>
                  </div>
                  <span className="font-semibold text-yellow-600">1</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <XCircle className="h-4 w-4 text-red-600" />
                    <span className="text-sm">Failed</span>
                  </div>
                  <span className="font-semibold text-red-600">1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Process Validation Results */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Process Validation Results</h2>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search processes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                />
              </div>
              <select 
                value={validationStatus}
                onChange={(e) => setValidationStatus(e.target.value)}
                className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
              >
                <option value="all">All Status</option>
                <option value="passed">Passed</option>
                <option value="warning">Warning</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Process</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Issues</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Last Validated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {filteredValidations.map((validation, index) => (
                  <tr key={index} className="hover:bg-accent/50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-foreground">{validation.process}</div>
                      <div className="text-sm text-muted-foreground">
                        {validation.rules.length} rules applied
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(validation.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(validation.status)}`}>
                          {validation.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-lg font-bold ${getScoreColor(validation.score)}`}>
                        {validation.score}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <span className="text-red-600 font-semibold">{validation.criticalIssues}</span> critical, {' '}
                        <span className="text-yellow-600 font-semibold">{validation.warningIssues}</span> warnings
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(validation.lastValidated).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center space-x-2">
                        <button className="p-1 hover:bg-accent rounded">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1 hover:bg-accent rounded">
                          <Play className="h-4 w-4" />
                        </button>
                        <button className="p-1 hover:bg-accent rounded">
                          <FileText className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}