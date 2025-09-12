'use client'

import { useState } from 'react'
import { FileText, Download, Calendar, Filter, Search, BarChart3, PieChart, TrendingUp, Clock, Users, Zap, CheckCircle, Eye, Share2, Plus, RefreshCw } from 'lucide-react'

export default function ReportsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [dateRange, setDateRange] = useState('30d')
  const [reportType, setReportType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const reportTemplates = [
    {
      id: 'process-performance',
      name: 'Process Performance Summary',
      description: 'Comprehensive overview of all process metrics and KPIs',
      type: 'performance',
      frequency: 'Weekly',
      lastGenerated: '2024-01-15',
      size: '2.3 MB',
      pages: 12
    },
    {
      id: 'compliance-audit',
      name: 'Compliance Audit Report',
      description: 'Regulatory compliance status and audit trail documentation',
      type: 'compliance',
      frequency: 'Monthly',
      lastGenerated: '2024-01-01',
      size: '1.8 MB',
      pages: 24
    },
    {
      id: 'efficiency-analysis',
      name: 'Efficiency Analysis Report',
      description: 'Detailed analysis of process efficiency and improvement opportunities',
      type: 'analysis',
      frequency: 'Bi-weekly',
      lastGenerated: '2024-01-10',
      size: '3.1 MB',
      pages: 18
    },
    {
      id: 'cost-benefit',
      name: 'Cost-Benefit Analysis',
      description: 'Financial impact analysis of process optimizations and ROI calculations',
      type: 'financial',
      frequency: 'Monthly',
      lastGenerated: '2024-01-01',
      size: '1.5 MB',
      pages: 8
    },
    {
      id: 'bottleneck-analysis',
      name: 'Bottleneck Analysis Report',
      description: 'Identification and analysis of process bottlenecks and resolution strategies',
      type: 'analysis',
      frequency: 'Weekly',
      lastGenerated: '2024-01-12',
      size: '2.7 MB',
      pages: 15
    }
  ]

  const recentReports = [
    {
      id: '1',
      name: 'Q4 2023 Process Performance',
      template: 'Process Performance Summary',
      generatedBy: 'John Doe',
      generatedAt: '2024-01-15 09:30',
      format: 'PDF',
      size: '2.3 MB',
      downloads: 12,
      status: 'completed'
    },
    {
      id: '2',
      name: 'Invoice Processing Optimization',
      template: 'Efficiency Analysis Report',
      generatedBy: 'Jane Smith',
      generatedAt: '2024-01-14 14:20',
      format: 'Excel',
      size: '890 KB',
      downloads: 8,
      status: 'completed'
    },
    {
      id: '3',
      name: 'December Compliance Audit',
      template: 'Compliance Audit Report',
      generatedBy: 'Mike Johnson',
      generatedAt: '2024-01-13 11:45',
      format: 'PDF',
      size: '1.8 MB',
      downloads: 15,
      status: 'completed'
    },
    {
      id: '4',
      name: 'Weekly Bottleneck Report',
      template: 'Bottleneck Analysis Report',
      generatedBy: 'System',
      generatedAt: '2024-01-12 08:00',
      format: 'PDF',
      size: '2.1 MB',
      downloads: 5,
      status: 'scheduled'
    }
  ]

  const reportMetrics = {
    totalReports: 156,
    thisMonth: 24,
    totalDownloads: 1240,
    avgSize: '2.1 MB'
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'performance': return 'text-blue-600 bg-blue-100'
      case 'compliance': return 'text-green-600 bg-green-100'
      case 'analysis': return 'text-purple-600 bg-purple-100'
      case 'financial': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'processing': return 'text-yellow-600 bg-yellow-100'
      case 'scheduled': return 'text-blue-600 bg-blue-100'
      case 'failed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredTemplates = reportTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = reportType === 'all' || template.type === reportType
    return matchesSearch && matchesType
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-2">Generate and manage process reports with export capabilities</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="border border-input hover:bg-accent px-4 py-2 rounded-lg flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Custom Report</span>
          </button>
          <button className="bg-foreground hover:bg-foreground/80 text-background px-4 py-2 rounded-lg flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Report Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <FileText className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Total Reports</p>
              <p className="text-2xl font-bold text-foreground">{reportMetrics.totalReports}</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+8% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold text-foreground">{reportMetrics.thisMonth}</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+15% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <Download className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Total Downloads</p>
              <p className="text-2xl font-bold text-foreground">{reportMetrics.totalDownloads.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span className="text-sm">+22% vs last month</span>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-muted p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-foreground" />
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Avg Report Size</p>
              <p className="text-2xl font-bold text-foreground">{reportMetrics.avgSize}</p>
            </div>
          </div>
          <div className="flex items-center text-muted-foreground">
            <span className="text-sm">Stable</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Report Templates */}
        <div className="lg:col-span-2 bg-card rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Report Templates</h2>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search templates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                  />
                </div>
                <select 
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                >
                  <option value="all">All Types</option>
                  <option value="performance">Performance</option>
                  <option value="compliance">Compliance</option>
                  <option value="analysis">Analysis</option>
                  <option value="financial">Financial</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {filteredTemplates.map((template) => (
                <div key={template.id} className="p-5 border border-border rounded-lg hover:bg-accent/50 transition-all hover:shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-semibold text-foreground">{template.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(template.type)}`}>
                          {template.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{template.frequency}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FileText className="h-4 w-4" />
                          <span>{template.pages} pages</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          <span>{template.size}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
                        <FileText className="h-4 w-4" />
                        <span>Generate</span>
                      </button>
                      <button className="p-2 border border-input hover:bg-accent rounded-lg">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>Last generated: {new Date(template.lastGenerated).toLocaleDateString()}</span>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        <span>+12% this month</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>24 users</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Generate */}
        <div className="space-y-6">
          <div className="bg-card rounded-lg shadow-sm border border-border">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Quick Generate</h3>
            </div>
            
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Report Template</label>
                <select 
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                >
                  <option value="">Select template...</option>
                  {reportTemplates.map((template) => (
                    <option key={template.id} value={template.id}>{template.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
                <select 
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                >
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="12m">Last 12 months</option>
                  <option value="custom">Custom range</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Export Format</label>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-input rounded-lg hover:bg-accent cursor-pointer">
                    <input type="radio" name="format" value="pdf" className="mr-3" defaultChecked />
                    <div>
                      <span className="font-medium text-foreground">PDF Report</span>
                      <p className="text-sm text-muted-foreground">Best for sharing and printing</p>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-input rounded-lg hover:bg-accent cursor-pointer">
                    <input type="radio" name="format" value="excel" className="mr-3" />
                    <div>
                      <span className="font-medium text-foreground">Excel Spreadsheet</span>
                      <p className="text-sm text-muted-foreground">For detailed analysis and calculations</p>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-input rounded-lg hover:bg-accent cursor-pointer">
                    <input type="radio" name="format" value="csv" className="mr-3" />
                    <div>
                      <span className="font-medium text-foreground">CSV Data</span>
                      <p className="text-sm text-muted-foreground">Raw data for importing into other systems</p>
                    </div>
                  </label>
                </div>
              </div>
              
              <button 
                disabled={!selectedTemplate}
                className="w-full bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-3 rounded-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Download className="h-5 w-5" />
                <span>Generate Report</span>
              </button>
            </div>
          </div>

          <div className="bg-card rounded-lg shadow-sm border border-border">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Export Options</h3>
            </div>
            
            <div className="p-6 space-y-3">
              <button className="w-full flex items-center justify-center space-x-3 p-4 border border-input rounded-lg hover:bg-accent transition-colors">
                <FileText className="h-5 w-5" />
                <span className="font-medium">PDF Report</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-3 p-4 border border-input rounded-lg hover:bg-accent transition-colors">
                <BarChart3 className="h-5 w-5" />
                <span className="font-medium">Excel Spreadsheet</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-3 p-4 border border-input rounded-lg hover:bg-accent transition-colors">
                <Download className="h-5 w-5" />
                <span className="font-medium">CSV Data</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-3 p-4 border border-input rounded-lg hover:bg-accent transition-colors">
                <Share2 className="h-5 w-5" />
                <span className="font-medium">Email Report</span>
              </button>
            </div>
            
            <div className="p-6 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Schedule Reports</span>
                <button className="text-sm text-primary hover:underline">Set Up</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-card rounded-lg shadow-sm border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Recent Reports</h2>
            <button className="p-2 hover:bg-accent/50 rounded-lg">
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Report Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Template</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Generated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Format</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border">
                {recentReports.map((report) => (
                  <tr key={report.id} className="hover:bg-accent/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-foreground">{report.name}</div>
                        <div className="text-sm text-muted-foreground">by {report.generatedBy}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {report.template}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(report.generatedAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {report.format}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {report.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center space-x-2">
                        <button className="p-1.5 hover:bg-accent rounded transition-colors" title="View">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 hover:bg-accent rounded transition-colors" title="Download">
                          <Download className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 hover:bg-accent rounded transition-colors" title="Share">
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {recentReports.length} of {reportMetrics.totalReports} reports
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm border border-input rounded hover:bg-accent transition-colors">
                Previous
              </button>
              <button className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
                1
              </button>
              <button className="px-3 py-1.5 text-sm border border-input rounded hover:bg-accent transition-colors">
                2
              </button>
              <button className="px-3 py-1.5 text-sm border border-input rounded hover:bg-accent transition-colors">
                3
              </button>
              <button className="px-3 py-1.5 text-sm border border-input rounded hover:bg-accent transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}