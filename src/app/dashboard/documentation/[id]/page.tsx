import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  FileText, 
  Download, 
  Share2, 
  Edit3, 
  Eye,
  Clock,
  User as UserIcon,
  Shield,
  Globe,
  GitBranch,
  Workflow,
  Languages,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

import BPMNViewer from '@/components/bpmn/BPMNViewer'
import LanguageSelector from '@/components/ui/LanguageSelector'
import VersionControl, { DocumentVersion } from '@/components/documentation/VersionControl'
import PermissionGuard from '@/components/auth/PermissionGuard'
import { generateSampleBPMNProcess } from '@/lib/bpmn-generator'
import { translationService, Language } from '@/lib/translations'
import { accessControl, User } from '@/lib/access-control'
import { getDocumentById } from '@/lib/documentation-data'

export default function DocumentationDetailPage() {
  const params = useParams()
  const navigate = useNavigate()
  const documentId = params.id as string
  
  // State
  const [activeTab, setActiveTab] = useState('overview')
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en')
  const [isEditing, setIsEditing] = useState(false)
  const [showAccessControls, setShowAccessControls] = useState(false)
  
  // Get document data
  const document = getDocumentById(documentId)
  
  // Sample BPMN process
  const bpmnProcess = generateSampleBPMNProcess(document?.title || 'Sample Process')
  
  // Sample version history
  const versions: DocumentVersion[] = [
    {
      id: 'v3',
      version: '3.0',
      timestamp: '2024-01-15T10:30:00Z',
      author: { name: 'John Doe', email: 'john@example.com' },
      changes: { added: 5, modified: 12, deleted: 2 },
      summary: 'Updated approval thresholds and added new validation step',
      tags: ['compliance', 'optimization'],
      approved: true,
      approvedBy: 'Jane Smith',
      impact: {
        level: 'medium',
        affectedProcesses: ['Invoice Processing', 'Payment Approval'],
        affectedDepartments: ['Finance', 'Accounting'],
        complianceImpact: true,
        estimatedDowntime: '15 minutes'
      }
    },
    {
      id: 'v2',
      version: '2.1',
      timestamp: '2024-01-10T14:20:00Z',
      author: { name: 'Alice Brown', email: 'alice@example.com' },
      changes: { added: 2, modified: 8, deleted: 0 },
      summary: 'Fixed exception handling and improved error messages',
      tags: ['bugfix', 'enhancement'],
      approved: true,
      approvedBy: 'Bob Wilson',
      impact: {
        level: 'low',
        affectedProcesses: [],
        affectedDepartments: ['IT'],
        complianceImpact: false
      }
    },
    {
      id: 'v1',
      version: '1.0',
      timestamp: '2024-01-01T09:00:00Z',
      author: { name: 'System Admin', email: 'admin@example.com' },
      changes: { added: 50, modified: 0, deleted: 0 },
      summary: 'Initial version of the process documentation',
      tags: ['initial'],
      approved: true,
      approvedBy: 'Jane Smith',
      impact: {
        level: 'high',
        affectedProcesses: [],
        affectedDepartments: ['All'],
        complianceImpact: true
      }
    }
  ]

  // Set up mock user for access control demo
  useEffect(() => {
    const mockUser: User = {
      id: 'user-001',
      email: 'demo@processpilot.ai',
      name: 'Demo User',
      roles: ['editor', 'approver'],
      departments: ['finance', 'operations'],
      customPermissions: ['document.publish']
    }
    accessControl.setCurrentUser(mockUser)
  }, [])

  // Handle language change
  const handleLanguageChange = (lang: Language) => {
    setCurrentLanguage(lang)
    translationService.setLanguage(lang)
  }

  // Translate content
  const t = (key: string) => translationService.translate(key)

  if (!document) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Document Not Found</h3>
          <p className="text-muted-foreground mb-4">The requested document could not be found.</p>
          <Link 
            href="/dashboard/documentation"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Documentation
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Link 
                href="/dashboard/documentation"
                className="p-2 hover:bg-accent rounded-lg transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold">{document.title}</h1>
                <p className="text-muted-foreground">{document.description}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <LanguageSelector onLanguageChange={handleLanguageChange} />
              
              <PermissionGuard permission="document.edit">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-4 py-2 border border-input rounded-lg hover:bg-accent transition-colors"
                >
                  <Edit3 className="h-4 w-4" />
                  {isEditing ? 'View Mode' : 'Edit'}
                </button>
              </PermissionGuard>
              
              <PermissionGuard permission="document.approve">
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
                  <CheckCircle className="h-4 w-4" />
                  Approve
                </button>
              </PermissionGuard>
              
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-lg hover:bg-accent">
                <Share2 className="h-4 w-4" />
                Share
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 border border-input rounded-lg hover:bg-accent">
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <UserIcon className="h-4 w-4" />
              <span>{document.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Updated {new Date(document.updated).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              <span>Version {document.version}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span>{document.views} views</span>
            </div>
            <PermissionGuard permission="role.manage" showUnauthorized={false}>
              <button
                onClick={() => setShowAccessControls(!showAccessControls)}
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Shield className="h-4 w-4" />
                <span>Access Controls</span>
              </button>
            </PermissionGuard>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <div className="flex gap-6 border-b border-border -mb-px">
            {['overview', 'bpmn-diagram', 'procedures', 'versions', 'comments'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors capitalize ${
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
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <h2>{t('process')}: {document.title}</h2>
                <p className="text-lg text-muted-foreground">
                  {currentLanguage === 'en' ? document.description : t('invoice_approval_desc')}
                </p>
                
                <h3>Process Steps</h3>
                <ol>
                  <li>{t('start')}: Document submission</li>
                  <li>{t('task')}: Initial validation</li>
                  <li>{t('decision')}: Approval routing</li>
                  <li>{t('approval')}: Manager review</li>
                  <li>{t('review')}: Quality check</li>
                  <li>{t('end')}: Process completion</li>
                </ol>

                <h3>Key Information</h3>
                <ul>
                  <li>Average completion time: 2.5 hours</li>
                  <li>Success rate: 94%</li>
                  <li>Monthly volume: 450 processes</li>
                  <li>Automation level: 75%</li>
                </ul>

                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-3">
                    <Languages className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100">
                        Multi-Language Support
                      </h4>
                      <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                        This document is available in {translationService.getAvailableLanguages().length} languages. 
                        Use the language selector in the header to switch between languages.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BPMN Diagram Tab */}
        {activeTab === 'bpmn-diagram' && (
          <div className="max-w-7xl mx-auto">
            <div className="mb-4">
              <h2 className="text-xl font-semibold mb-2">BPMN 2.0 Process Diagram</h2>
              <p className="text-muted-foreground">
                Interactive process visualization compliant with BPMN 2.0 standards
              </p>
            </div>
            
            <div className="h-[600px]">
              <BPMNViewer 
                process={bpmnProcess} 
                className="h-full"
                editable={isEditing && accessControl.hasPermission('document.edit')}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Workflow className="h-4 w-4 text-primary" />
                  <span className="font-medium">Process Complexity</span>
                </div>
                <p className="text-2xl font-bold">Medium</p>
                <p className="text-sm text-muted-foreground">8 steps, 2 decision points</p>
              </div>
              
              <div className="bg-card p-4 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-medium">BPMN Compliance</span>
                </div>
                <p className="text-2xl font-bold text-green-600">100%</p>
                <p className="text-sm text-muted-foreground">Fully compliant with BPMN 2.0</p>
              </div>
              
              <div className="bg-card p-4 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">Export Formats</span>
                </div>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">SVG, PNG, PDF, XML, JSON</p>
              </div>
            </div>
          </div>
        )}

        {/* Versions Tab */}
        {activeTab === 'versions' && (
          <div className="max-w-5xl mx-auto">
            <div className="mb-4">
              <h2 className="text-xl font-semibold mb-2">{t('version_control')}</h2>
              <p className="text-muted-foreground">
                Track changes, analyze impact, and manage document versions
              </p>
            </div>
            
            <VersionControl
              documentId={documentId}
              versions={versions}
              currentVersion={document.version}
              onVersionChange={(version) => console.log('Version changed to:', version)}
              onRevert={(version) => console.log('Reverting to version:', version)}
            />
          </div>
        )}

        {/* Access Controls Modal */}
        {showAccessControls && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-lg border border-border w-full max-w-2xl">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {t('access_control')}
                  </h2>
                  <button
                    onClick={() => setShowAccessControls(false)}
                    className="p-2 hover:bg-accent rounded-md"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-3">Document Permissions</h3>
                    <div className="space-y-2">
                      {['Viewer', 'Editor', 'Approver', 'Admin'].map((role) => (
                        <div key={role} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <p className="font-medium">{role}</p>
                            <p className="text-sm text-muted-foreground">
                              {role === 'Viewer' && 'Can view document only'}
                              {role === 'Editor' && 'Can view and edit document'}
                              {role === 'Approver' && 'Can approve and publish changes'}
                              {role === 'Admin' && 'Full control over document'}
                            </p>
                          </div>
                          <button className="px-3 py-1 text-sm border border-input rounded-md hover:bg-accent">
                            Configure
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Department Access</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Finance', 'HR', 'Operations', 'IT', 'Legal'].map((dept) => (
                        <span key={dept} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-sm">
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Changes to access controls require administrator approval</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}