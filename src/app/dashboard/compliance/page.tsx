'use client'

import { useState } from 'react'
import { 
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Users,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Plus,
  AlertCircle,
  Lock,
  Unlock,
  Calendar,
  BarChart3,
  TrendingUp,
  Target,
  Gavel,
  Building,
  Globe,
  Database,
  Key,
  UserCheck,
  FileCheck,
  BookOpen,
  Settings,
  Bell,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  X,
  Upload,
  Trash2,
  Archive
} from 'lucide-react'

const complianceFrameworks = [
  {
    id: 'sox',
    name: 'Sarbanes-Oxley (SOX)',
    description: 'Financial reporting and internal controls compliance',
    status: 'compliant',
    lastAudit: '2024-06-15',
    nextReview: '2024-12-15',
    controlsCount: 45,
    compliance: 98,
    riskLevel: 'low',
    processes: 23,
    findings: 2,
    remediated: 2,
    color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    description: 'European data protection and privacy regulations',
    status: 'review_needed',
    lastAudit: '2024-05-20',
    nextReview: '2024-09-20',
    controlsCount: 32,
    compliance: 85,
    riskLevel: 'medium',
    processes: 18,
    findings: 5,
    remediated: 3,
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
  },
  {
    id: 'hipaa',
    name: 'HIPAA',
    description: 'Healthcare information privacy and security',
    status: 'compliant',
    lastAudit: '2024-07-10',
    nextReview: '2025-01-10',
    controlsCount: 28,
    compliance: 94,
    riskLevel: 'low',
    processes: 12,
    findings: 1,
    remediated: 1,
    color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
  },
  {
    id: 'iso27001',
    name: 'ISO 27001',
    description: 'Information security management system',
    status: 'non_compliant',
    lastAudit: '2024-04-30',
    nextReview: '2024-10-30',
    controlsCount: 114,
    compliance: 72,
    riskLevel: 'high',
    processes: 35,
    findings: 12,
    remediated: 4,
    color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
  }
]

const auditFindings = [
  {
    id: 'find-001',
    framework: 'GDPR',
    severity: 'high',
    title: 'Missing Data Subject Consent Records',
    description: 'Customer onboarding process lacks proper consent tracking for data processing activities',
    processId: 'proc-008',
    processName: 'Customer Registration',
    identifiedDate: '2024-08-15',
    dueDate: '2024-09-30',
    assignee: 'Sarah Johnson',
    status: 'in_progress',
    riskScore: 85,
    businessImpact: 'Potential GDPR fines up to €20M or 4% of annual revenue',
    recommendation: 'Implement consent management system with granular tracking',
    evidence: ['Screenshot_consent_missing.png', 'Process_flow_analysis.pdf']
  },
  {
    id: 'find-002',
    framework: 'SOX',
    severity: 'medium',
    title: 'Inadequate Segregation of Duties',
    description: 'Invoice approval process allows same person to create and approve payments over $5,000',
    processId: 'proc-003',
    processName: 'Accounts Payable',
    identifiedDate: '2024-08-12',
    dueDate: '2024-10-15',
    assignee: 'Michael Chen',
    status: 'pending',
    riskScore: 65,
    businessImpact: 'Risk of unauthorized payments and financial misstatement',
    recommendation: 'Implement mandatory dual approval for payments exceeding $5,000',
    evidence: ['Approval_matrix_analysis.xlsx', 'User_permissions_audit.pdf']
  },
  {
    id: 'find-003',
    framework: 'ISO27001',
    severity: 'critical',
    title: 'Unencrypted Data Transmission',
    description: 'Customer data transmitted without encryption in order processing workflow',
    processId: 'proc-012',
    processName: 'Order Processing',
    identifiedDate: '2024-08-18',
    dueDate: '2024-09-15',
    assignee: 'Alex Kumar',
    status: 'overdue',
    riskScore: 92,
    businessImpact: 'Data breach risk, potential regulatory fines and reputation damage',
    recommendation: 'Implement TLS 1.3 encryption for all data transmission points',
    evidence: ['Network_traffic_analysis.pcap', 'Security_scan_results.pdf']
  }
]

const complianceControls = [
  {
    id: 'ctrl-001',
    name: 'Access Control Review',
    framework: 'SOX',
    frequency: 'Monthly',
    owner: 'IT Security Team',
    lastExecution: '2024-08-20',
    nextDue: '2024-09-20',
    status: 'completed',
    effectiveness: 95,
    automation: 'automated'
  },
  {
    id: 'ctrl-002',
    name: 'Data Retention Policy',
    framework: 'GDPR',
    frequency: 'Quarterly',
    owner: 'Data Protection Officer',
    lastExecution: '2024-07-15',
    nextDue: '2024-10-15',
    status: 'pending',
    effectiveness: 88,
    automation: 'manual'
  },
  {
    id: 'ctrl-003',
    name: 'Vulnerability Assessment',
    framework: 'ISO27001',
    frequency: 'Weekly',
    owner: 'Security Operations',
    lastExecution: '2024-08-25',
    nextDue: '2024-09-01',
    status: 'in_progress',
    effectiveness: 72,
    automation: 'semi-automated'
  }
]

const dataSubjectRequests = [
  {
    id: 'dsr-001',
    type: 'data_access',
    requester: 'john.doe@email.com',
    submittedDate: '2024-08-20',
    dueDate: '2024-09-19',
    status: 'in_progress',
    processor: 'Sarah Johnson',
    complexity: 'medium',
    dataCategories: ['Personal Info', 'Transaction History', 'Support Tickets']
  },
  {
    id: 'dsr-002',
    type: 'data_deletion',
    requester: 'jane.smith@email.com',
    submittedDate: '2024-08-18',
    dueDate: '2024-09-17',
    status: 'completed',
    processor: 'Mike Rodriguez',
    complexity: 'low',
    dataCategories: ['Personal Info', 'Marketing Preferences']
  },
  {
    id: 'dsr-003',
    type: 'data_portability',
    requester: 'robert.wilson@email.com',
    submittedDate: '2024-08-22',
    dueDate: '2024-09-21',
    status: 'pending',
    processor: 'Unassigned',
    complexity: 'high',
    dataCategories: ['Personal Info', 'Transaction History', 'Analytics Data', 'Support History']
  }
]

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedFramework, setSelectedFramework] = useState(null)
  const [showFindingModal, setShowFindingModal] = useState(false)
  const [selectedFinding, setSelectedFinding] = useState(null)
  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const getStatusIcon = (status) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="text-green-600" size={16} />
      case 'review_needed': return <AlertTriangle className="text-yellow-600" size={16} />
      case 'non_compliant': return <AlertCircle className="text-red-600" size={16} />
      default: return <Clock className="text-gray-600" size={16} />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    }
  }

  const filteredFindings = auditFindings.filter(finding => {
    const matchesSeverity = filterSeverity === 'all' || finding.severity === filterSeverity
    const matchesStatus = filterStatus === 'all' || finding.status === filterStatus
    return matchesSeverity && matchesStatus
  })

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Compliance Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor regulatory compliance, audit findings, and risk management across all frameworks
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
              <RefreshCw size={16} />
              Refresh Data
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              <Plus size={16} />
              New Audit
            </button>
          </div>
        </div>
      </div>

      {/* Compliance Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-green-600" size={24} />
            <div>
              <p className="text-2xl font-bold">
                {complianceFrameworks.filter(f => f.status === 'compliant').length}
              </p>
              <p className="text-sm text-muted-foreground">Compliant Frameworks</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-orange-600" size={24} />
            <div>
              <p className="text-2xl font-bold">{filteredFindings.length}</p>
              <p className="text-sm text-muted-foreground">Open Findings</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-blue-600" size={24} />
            <div>
              <p className="text-2xl font-bold">
                {Math.round(complianceFrameworks.reduce((acc, f) => acc + f.compliance, 0) / complianceFrameworks.length)}%
              </p>
              <p className="text-sm text-muted-foreground">Avg. Compliance</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-purple-600" size={24} />
            <div>
              <p className="text-2xl font-bold">
                {complianceControls.filter(c => c.status === 'pending').length}
              </p>
              <p className="text-sm text-muted-foreground">Controls Due</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6">
        <div className="flex gap-6 border-b border-border">
          {['overview', 'audit-findings', 'controls', 'data-requests', 'reports'].map((tab) => (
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
          {/* Compliance Frameworks */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Compliance Frameworks</h3>
              <button className="text-sm text-primary hover:underline">View All Frameworks</button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {complianceFrameworks.map((framework) => (
                <div key={framework.id} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold">{framework.name}</h4>
                        {getStatusIcon(framework.status)}
                        <span className={`px-2 py-1 text-xs rounded ${framework.color}`}>
                          {framework.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{framework.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Compliance Score</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 bg-secondary rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              framework.compliance >= 90 ? 'bg-green-500' :
                              framework.compliance >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${framework.compliance}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{framework.compliance}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Risk Level</p>
                      <p className={`text-sm font-medium mt-1 ${
                        framework.riskLevel === 'low' ? 'text-green-600' :
                        framework.riskLevel === 'medium' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {framework.riskLevel.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Controls</p>
                      <p className="font-medium">{framework.controlsCount}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Processes</p>
                      <p className="font-medium">{framework.processes}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Findings</p>
                      <p className="font-medium">{framework.findings}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Remediated</p>
                      <p className="font-medium text-green-600">{framework.remediated}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">
                      Next Review: {new Date(framework.nextReview).toLocaleDateString()}
                    </div>
                    <button className="flex items-center gap-1 px-3 py-1 text-sm border border-input rounded-md hover:bg-accent">
                      <Eye size={14} />
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Heatmap */}
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-4">Compliance Risk Heatmap</h3>
            <div className="h-64 flex items-center justify-center bg-muted rounded">
              <p className="text-muted-foreground">Risk heatmap visualization would be displayed here</p>
            </div>
          </div>
        </div>
      )}

      {/* Audit Findings Tab */}
      {activeTab === 'audit-findings' && (
        <div>
          {/* Filters and Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="lg:col-span-3 bg-card p-4 rounded-lg border border-border">
              <div className="flex flex-wrap items-center gap-4">
                <Filter size={16} className="text-muted-foreground" />
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="px-3 py-2 bg-background border border-input rounded-md text-sm"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 bg-background border border-input rounded-md text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{filteredFindings.length} findings</span>
                  <span>•</span>
                  <span>{filteredFindings.filter(f => f.status === 'overdue').length} overdue</span>
                </div>
              </div>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border flex items-center justify-center">
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent w-full justify-center">
                <Download size={16} />
                <span>Export Findings</span>
              </button>
            </div>
          </div>

          {/* Findings List */}
          <div className="space-y-4">
            {filteredFindings.map((finding) => (
              <div key={finding.id} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h4 className="font-semibold">{finding.title}</h4>
                      <span className={`px-2 py-1 text-xs rounded ${getSeverityColor(finding.severity)}`}>
                        {finding.severity}
                      </span>
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded dark:bg-blue-900/30 dark:text-blue-400">
                        {finding.framework}
                      </span>
                      {finding.status === 'overdue' && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded dark:bg-red-900/30 dark:text-red-400">
                          Overdue
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{finding.description}</p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Process: </span>
                      <span className="font-medium">{finding.processName}</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <button 
                      onClick={() => {
                        setSelectedFinding(finding)
                        setShowFindingModal(true)
                      }}
                      className="flex items-center gap-1 px-3 py-1 border border-input rounded-md hover:bg-accent text-sm"
                    >
                      <Eye size={14} />
                      Details
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm">
                      <Edit size={14} />
                      Update
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Risk Score</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-secondary rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            finding.riskScore >= 80 ? 'bg-red-500' :
                            finding.riskScore >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${finding.riskScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{finding.riskScore}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Assignee</p>
                    <p className="text-sm font-medium">{finding.assignee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className={`text-sm font-medium ${
                      finding.status === 'overdue' ? 'text-red-600' :
                      finding.status === 'in_progress' ? 'text-blue-600' :
                      finding.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {finding.status.replace('_', ' ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="text-sm font-medium">{new Date(finding.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Evidence</p>
                    <p className="text-sm font-medium">{finding.evidence.length} files</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Business Impact:</p>
                  <p className="text-sm">{finding.businessImpact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls Tab */}
      {activeTab === 'controls' && (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Compliance Controls</h3>
              <p className="text-sm text-muted-foreground">Manage and monitor compliance controls across frameworks</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              <Plus size={16} />
              Add Control
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Total Controls</p>
              <p className="text-2xl font-bold">{complianceControls.length}</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">{complianceControls.filter(c => c.status === 'completed').length}</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold">{complianceControls.filter(c => c.status === 'in_progress').length}</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">{complianceControls.filter(c => c.status === 'pending').length}</p>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left p-4 font-medium">Control Name</th>
                  <th className="text-left p-4 font-medium">Framework</th>
                  <th className="text-left p-4 font-medium">Owner</th>
                  <th className="text-left p-4 font-medium">Frequency</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Effectiveness</th>
                  <th className="text-left p-4 font-medium">Next Due</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {complianceControls.map((control) => (
                  <tr key={control.id} className="border-b border-border hover:bg-accent/50">
                    <td className="p-4">
                      <div>
                        <p className="font-medium">{control.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {control.automation === 'automated' ? '🤖 Automated' :
                           control.automation === 'semi-automated' ? '⚡ Semi-automated' : '👤 Manual'}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded dark:bg-blue-900/30 dark:text-blue-400">
                        {control.framework}
                      </span>
                    </td>
                    <td className="p-4">{control.owner}</td>
                    <td className="p-4">{control.frequency}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs rounded ${
                        control.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        control.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {control.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-secondary rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              control.effectiveness >= 90 ? 'bg-green-500' :
                              control.effectiveness >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${control.effectiveness}%` }}
                          />
                        </div>
                        <span className="text-sm">{control.effectiveness}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm">
                      {new Date(control.nextDue).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-accent rounded">
                          <Eye size={14} />
                        </button>
                        <button className="p-1 hover:bg-accent rounded">
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Data Requests Tab */}
      {activeTab === 'data-requests' && (
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="lg:col-span-3">
              <h3 className="text-lg font-semibold">Data Subject Requests (GDPR)</h3>
              <p className="text-sm text-muted-foreground">Manage and track all data subject requests</p>
            </div>
            <div className="flex justify-end">
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                <Plus size={16} />
                <span>New Request</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Pending Requests</p>
              <p className="text-2xl font-bold">{dataSubjectRequests.filter(r => r.status === 'pending').length}</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold">{dataSubjectRequests.filter(r => r.status === 'in_progress').length}</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">{dataSubjectRequests.filter(r => r.status === 'completed').length}</p>
            </div>
          </div>

          <div className="space-y-4">
            {dataSubjectRequests.map((request) => (
              <div key={request.id} className="bg-card p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h4 className="font-semibold">
                        {request.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} Request
                      </h4>
                      <span className={`px-2 py-1 text-xs rounded ${
                        request.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                        request.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {request.status.replace('_', ' ')}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded ${
                        request.complexity === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                        request.complexity === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {request.complexity} complexity
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Requester: {request.requester}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 px-3 py-1 border border-input rounded-md hover:bg-accent text-sm">
                      <Eye size={14} />
                      <span>View</span>
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm">
                      <Edit size={14} />
                      <span>Process</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Submitted</p>
                    <p className="text-sm font-medium">{new Date(request.submittedDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="text-sm font-medium">{new Date(request.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Processor</p>
                    <p className="text-sm font-medium">{request.processor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Data Categories</p>
                    <p className="text-sm font-medium">{request.dataCategories.length} types</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Data Categories:</p>
                  <div className="flex gap-2 flex-wrap">
                    {request.dataCategories.map((category, index) => (
                      <span key={index} className="px-2 py-1 text-xs bg-secondary rounded">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="font-semibold mb-3">Compliance Summary Report</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Executive summary of compliance status across all frameworks
              </p>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 w-full justify-center">
                <Download size={16} />
                Generate Report
              </button>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="font-semibold mb-3">Audit Findings Report</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Detailed report of all audit findings and remediation status
              </p>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 w-full justify-center">
                <Download size={16} />
                Generate Report
              </button>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="font-semibold mb-3">Risk Assessment Report</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Comprehensive risk analysis and mitigation recommendations
              </p>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 w-full justify-center">
                <Download size={16} />
                Generate Report
              </button>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold mb-4">Compliance Metrics Trends</h3>
            <div className="h-64 flex items-center justify-center bg-muted rounded">
              <p className="text-muted-foreground">Compliance trends chart would be displayed here</p>
            </div>
          </div>
        </div>
      )}

      {/* Finding Detail Modal */}
      {showFindingModal && selectedFinding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{selectedFinding.title}</h2>
                <button 
                  onClick={() => setShowFindingModal(false)}
                  className="p-2 hover:bg-accent rounded-md"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Finding Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Framework:</span>
                      <span className="font-medium">{selectedFinding.framework}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Severity:</span>
                      <span className={`font-medium ${
                        selectedFinding.severity === 'critical' ? 'text-red-600' :
                        selectedFinding.severity === 'high' ? 'text-orange-600' :
                        selectedFinding.severity === 'medium' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {selectedFinding.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Risk Score:</span>
                      <span className="font-medium">{selectedFinding.riskScore}/100</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Process:</span>
                      <span className="font-medium">{selectedFinding.processName}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Timeline & Status</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Identified:</span>
                      <span className="font-medium">{new Date(selectedFinding.identifiedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Due Date:</span>
                      <span className="font-medium">{new Date(selectedFinding.dueDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Assignee:</span>
                      <span className="font-medium">{selectedFinding.assignee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium">{selectedFinding.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Description</h3>
                <p className="text-sm text-muted-foreground">{selectedFinding.description}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Business Impact</h3>
                <p className="text-sm text-muted-foreground">{selectedFinding.businessImpact}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Recommendation</h3>
                <p className="text-sm text-muted-foreground">{selectedFinding.recommendation}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Evidence Files</h3>
                <div className="space-y-2">
                  {selectedFinding.evidence.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                      <FileText size={16} />
                      <span className="text-sm flex-1">{file}</span>
                      <button className="p-1 hover:bg-accent rounded">
                        <Download size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3">
              <button 
                onClick={() => setShowFindingModal(false)}
                className="px-6 py-2 border border-input rounded-md hover:bg-accent"
              >
                Close
              </button>
              <button className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}