'use client'

import { useState } from 'react'
import { 
  GitBranch, 
  History, 
  FileText, 
  User, 
  Calendar,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Info,
  GitCommit,
  GitMerge,
  ArrowRight,
  Eye,
  RotateCcw,
  Download,
  Shield,
  Users,
  Zap
} from 'lucide-react'

export interface DocumentVersion {
  id: string
  version: string
  timestamp: string
  author: {
    name: string
    email: string
    avatar?: string
  }
  changes: {
    added: number
    modified: number
    deleted: number
  }
  summary: string
  tags: string[]
  approved: boolean
  approvedBy?: string
  impact: {
    level: 'low' | 'medium' | 'high' | 'critical'
    affectedProcesses: string[]
    affectedDepartments: string[]
    complianceImpact: boolean
    estimatedDowntime?: string
  }
}

export interface ChangeImpactAnalysis {
  version: string
  overallRisk: 'low' | 'medium' | 'high' | 'critical'
  impacts: Array<{
    area: string
    type: 'process' | 'compliance' | 'technical' | 'operational'
    severity: 'low' | 'medium' | 'high'
    description: string
    mitigation?: string
  }>
  dependencies: Array<{
    name: string
    type: string
    impact: string
  }>
  rollbackPlan: {
    feasible: boolean
    estimatedTime: string
    steps: string[]
  }
  recommendations: string[]
}

interface VersionControlProps {
  documentId: string
  versions: DocumentVersion[]
  currentVersion: string
  onVersionChange?: (version: string) => void
  onRevert?: (version: string) => void
  className?: string
}

export default function VersionControl({ 
  documentId, 
  versions, 
  currentVersion,
  onVersionChange,
  onRevert,
  className = '' 
}: VersionControlProps) {
  const [selectedVersion, setSelectedVersion] = useState<string>(currentVersion)
  const [showDiff, setShowDiff] = useState(false)
  const [compareVersions, setCompareVersions] = useState<{ from: string; to: string }>({
    from: '',
    to: currentVersion
  })
  const [showImpactAnalysis, setShowImpactAnalysis] = useState(false)
  const [expandedVersions, setExpandedVersions] = useState<Set<string>>(new Set())

  const getImpactColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-600 bg-red-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getImpactIcon = (level: string) => {
    switch (level) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-4 h-4" />
      case 'medium':
        return <Info className="w-4 h-4" />
      case 'low':
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const toggleVersionExpansion = (versionId: string) => {
    const newExpanded = new Set(expandedVersions)
    if (newExpanded.has(versionId)) {
      newExpanded.delete(versionId)
    } else {
      newExpanded.add(versionId)
    }
    setExpandedVersions(newExpanded)
  }

  const generateImpactAnalysis = (version: DocumentVersion): ChangeImpactAnalysis => {
    // In a real implementation, this would analyze the actual changes
    return {
      version: version.version,
      overallRisk: version.impact.level,
      impacts: [
        {
          area: 'Invoice Processing',
          type: 'process',
          severity: version.impact.level === 'critical' ? 'high' : 'medium',
          description: 'Modified approval thresholds may affect processing time',
          mitigation: 'Notify finance team and update training materials'
        },
        {
          area: 'SOX Compliance',
          type: 'compliance',
          severity: version.impact.complianceImpact ? 'high' : 'low',
          description: 'Changes to approval workflow require audit trail update',
          mitigation: 'Document changes in compliance register'
        },
        {
          area: 'API Integration',
          type: 'technical',
          severity: 'low',
          description: 'New fields added to process data model',
          mitigation: 'Update API documentation and notify integration partners'
        }
      ],
      dependencies: version.impact.affectedProcesses.map(process => ({
        name: process,
        type: 'Process',
        impact: 'Requires workflow update'
      })),
      rollbackPlan: {
        feasible: true,
        estimatedTime: '15 minutes',
        steps: [
          'Create backup of current version',
          'Restore previous version from repository',
          'Update process registry',
          'Notify affected users',
          'Verify system functionality'
        ]
      },
      recommendations: [
        'Schedule change during low-traffic period',
        'Prepare rollback scripts before deployment',
        'Conduct user acceptance testing',
        'Update documentation and training materials'
      ]
    }
  }

  return (
    <div className={`bg-card rounded-lg border border-border ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Version Control</h3>
            <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
              v{currentVersion}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDiff(!showDiff)}
              className="px-3 py-1 text-sm border border-input rounded-md hover:bg-accent transition-colors"
            >
              Compare Versions
            </button>
            <button
              onClick={() => setShowImpactAnalysis(!showImpactAnalysis)}
              className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Impact Analysis
            </button>
          </div>
        </div>
      </div>

      {/* Version Timeline */}
      <div className="p-4 max-h-96 overflow-y-auto">
        <div className="space-y-2">
          {versions.map((version, index) => {
            const isExpanded = expandedVersions.has(version.id)
            const isCurrent = version.version === currentVersion
            
            return (
              <div
                key={version.id}
                className={`border rounded-lg transition-all ${
                  isCurrent ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                }`}
              >
                {/* Version Header */}
                <div className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleVersionExpansion(version.id)}
                        className="mt-1"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">v{version.version}</span>
                          {isCurrent && (
                            <span className="px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded">
                              Current
                            </span>
                          )}
                          {version.approved && (
                            <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Approved
                            </span>
                          )}
                          <span className={`px-2 py-0.5 text-xs rounded flex items-center gap-1 ${getImpactColor(version.impact.level)}`}>
                            {getImpactIcon(version.impact.level)}
                            {version.impact.level} impact
                          </span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">{version.summary}</p>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {version.author.name}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(version.timestamp).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600">+{version.changes.added}</span>
                            <span className="text-yellow-600">~{version.changes.modified}</span>
                            <span className="text-red-600">-{version.changes.deleted}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setSelectedVersion(version.version)
                          onVersionChange?.(version.version)
                        }}
                        className="p-1 hover:bg-accent rounded transition-colors"
                        title="View this version"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!isCurrent && (
                        <button
                          onClick={() => onRevert?.(version.version)}
                          className="p-1 hover:bg-accent rounded transition-colors"
                          title="Revert to this version"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        className="p-1 hover:bg-accent rounded transition-colors"
                        title="Download this version"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-3 pb-3 pt-0 border-t border-border/50">
                    <div className="mt-3 space-y-3">
                      {/* Impact Details */}
                      <div>
                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          Impact Assessment
                        </h4>
                        <div className="space-y-1 text-sm">
                          {version.impact.affectedProcesses.length > 0 && (
                            <div className="flex items-start gap-2">
                              <span className="text-muted-foreground">Affected Processes:</span>
                              <div className="flex flex-wrap gap-1">
                                {version.impact.affectedProcesses.map(process => (
                                  <span key={process} className="px-2 py-0.5 bg-secondary text-xs rounded">
                                    {process}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {version.impact.affectedDepartments.length > 0 && (
                            <div className="flex items-start gap-2">
                              <span className="text-muted-foreground">Affected Departments:</span>
                              <div className="flex flex-wrap gap-1">
                                {version.impact.affectedDepartments.map(dept => (
                                  <span key={dept} className="px-2 py-0.5 bg-secondary text-xs rounded">
                                    {dept}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {version.impact.complianceImpact && (
                            <div className="flex items-center gap-2 text-orange-600">
                              <Shield className="w-4 h-4" />
                              <span>Compliance impact detected</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tags */}
                      {version.tags.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2">Tags</h4>
                          <div className="flex flex-wrap gap-1">
                            {version.tags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Impact Analysis Modal */}
      {showImpactAnalysis && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Change Impact Analysis
                </h2>
                <button
                  onClick={() => setShowImpactAnalysis(false)}
                  className="p-2 hover:bg-accent rounded-md"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {versions[0] && (() => {
                const analysis = generateImpactAnalysis(versions[0])
                return (
                  <div className="space-y-6">
                    {/* Overall Risk */}
                    <div className={`p-4 rounded-lg ${getImpactColor(analysis.overallRisk)}`}>
                      <div className="flex items-center gap-2">
                        {getImpactIcon(analysis.overallRisk)}
                        <span className="font-semibold">
                          Overall Risk: {analysis.overallRisk.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Detailed Impacts */}
                    <div>
                      <h3 className="font-semibold mb-3">Detailed Impact Assessment</h3>
                      <div className="space-y-3">
                        {analysis.impacts.map((impact, index) => (
                          <div key={index} className="border border-border rounded-lg p-3">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="font-medium">{impact.area}</h4>
                                <p className="text-sm text-muted-foreground">{impact.description}</p>
                              </div>
                              <span className={`px-2 py-1 text-xs rounded ${getImpactColor(impact.severity)}`}>
                                {impact.severity}
                              </span>
                            </div>
                            {impact.mitigation && (
                              <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-sm">
                                <span className="font-medium">Mitigation: </span>
                                {impact.mitigation}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rollback Plan */}
                    <div>
                      <h3 className="font-semibold mb-3">Rollback Plan</h3>
                      <div className="border border-border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm">Feasibility:</span>
                          <span className={`px-2 py-1 text-xs rounded ${
                            analysis.rollbackPlan.feasible 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {analysis.rollbackPlan.feasible ? 'Feasible' : 'Complex'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm">Estimated Time:</span>
                          <span className="text-sm font-medium">{analysis.rollbackPlan.estimatedTime}</span>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Steps:</span>
                          <ol className="mt-2 space-y-1">
                            {analysis.rollbackPlan.steps.map((step, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="font-medium">{index + 1}.</span>
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h3 className="font-semibold mb-3">Recommendations</h3>
                      <ul className="space-y-2">
                        {analysis.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}