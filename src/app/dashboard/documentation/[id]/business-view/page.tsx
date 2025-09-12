'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  FileText, 
  Clock, 
  User, 
  Calendar, 
  Eye, 
  Star, 
  Share2, 
  Download, 
  Printer,
  Edit3,
  Bookmark,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  MoreHorizontal,
  Tag,
  Building2,
  Users,
  Shield,
  Zap,
  BarChart3,
  GitBranch,
  Activity,
  TrendingUp,
  Target,
  Timer,
  Settings,
  History,
  Copy,
  Trash2,
  ChevronRight,
  ChevronDown,
  Search,
  Filter,
  List,
  Grid3X3,
  X,
  Menu,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Link as LinkIcon,
  BookOpen,
  Layers,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  GitGraph,
  Workflow,
  Lightbulb,
  Wrench,
  Bell,
  AlertTriangle,
  Database,
  Cloud,
  Server,
  Globe,
  Lock,
  Unlock,
  RefreshCw,
  Cpu,
  HardDrive,
  Network,
  PieChart,
  LineChart,
  AreaChart,
  ScatterChart,
  BarChart,
  TrendingDown,
  TrendingUp as TrendingUpIcon
} from 'lucide-react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

// Mock document data based on standard business documentation practices
const mockDocument = {
  id: 'doc-001',
  title: 'Customer Onboarding Process',
  description: 'Standard operating procedure for onboarding new customers from initial contact to active user status',
  content: `# Customer Onboarding Process

## Document Information

**Document ID:** SOP-001  
**Version:** 2.1.0  
**Effective Date:** June 20, 2023  
**Author:** Sarah Johnson, Process Analyst  
**Review Date:** December 20, 2023  
**Approval Status:** Approved  

## Purpose

This Standard Operating Procedure (SOP) establishes the standardized process for onboarding new customers. The objective is to ensure consistent delivery of service, maintain compliance with regulatory requirements, and optimize customer satisfaction during the onboarding journey.

## Scope

This procedure applies to all customer-facing personnel involved in the onboarding process, including Sales, Customer Success, Implementation, and Support teams.

## Definitions

- **Lead:** A prospective customer who has expressed interest in our services
- **Account Manager:** The designated representative responsible for managing the customer relationship
- **Discovery Call:** An initial consultation to understand customer needs and requirements
- **Go-Live:** The official activation of services for the customer

## Responsibilities

| Role | Responsibilities |
|------|------------------|
| Sales Team | Lead qualification, initial contact, needs assessment |
| Account Manager | Relationship management, solution presentation, contract negotiation |
| Implementation Team | System setup, configuration, training delivery |
| Customer Success Manager | Ongoing support, value realization, renewal management |

## Process Overview

The customer onboarding process consists of eight sequential phases designed to guide customers from initial interest to active user status.

### Phase 1: Lead Capture and Initial Contact
- Receive lead through marketing channels
- Send welcome email within 2 hours
- Assign account manager based on territory

### Phase 2: Needs Assessment
- Schedule discovery call within 24 hours
- Document customer requirements and pain points
- Identify key stakeholders and decision makers

### Phase 3: Solution Presentation
- Prepare customized solution proposal
- Conduct product demonstration
- Address specific customer concerns

### Phase 4: Contract Negotiation
- Send contract for review
- Coordinate legal review if needed
- Obtain signed agreement

### Phase 5: Implementation Planning
- Schedule kickoff meeting
- Define success metrics and KPIs
- Assign implementation team

### Phase 6: System Setup and Configuration
- Create customer account
- Configure system settings
- Load initial data sets

### Phase 7: Training and Enablement
- Conduct user training sessions
- Provide documentation and resources
- Assign customer success manager

### Phase 8: Go-Live and Handoff
- Execute go-live checklist
- Monitor system performance
- Transition to customer success team

## Key Performance Indicators

| Metric | Target | Current | Unit |
|--------|--------|---------|------|
| Time to First Contact | < 2 hours | 1.5 hours | Hours |
| Discovery Call Scheduled | < 24 hours | 18 hours | Hours |
| Contract Signed | < 7 days | 5.2 days | Days |
| Implementation Complete | < 14 days | 11 days | Days |
| Customer Satisfaction (CSAT) | > 90% | 92% | Percentage |
| Onboarding Completion Rate | > 95% | 96% | Percentage |

## Compliance Requirements

This process must comply with the following regulations and standards:
- General Data Protection Regulation (GDPR)
- Service Organization Control 2 (SOC 2) Type II
- Industry-specific requirements based on customer vertical

## Risk Management

Potential risks and mitigation strategies include:
- **Delayed Response Times:** Implement automated escalation protocols
- **Incomplete Data Collection:** Use mandatory field validation in CRM
- **Miscommunication Between Teams:** Establish structured handoff procedures
- **Non-Compliance Issues:** Conduct monthly compliance audits

## Quality Assurance

Regular quality checks ensure process effectiveness:
- Weekly performance reviews
- Monthly stakeholder feedback collection
- Quarterly process optimization workshops
- Annual external process audit

## Revision History

| Version | Date | Changes Made | Author |
|---------|------|---------------|--------|
| 1.0.0 | Jan 15, 2023 | Initial version | Sarah Johnson |
| 1.1.0 | Feb 28, 2023 | Added compliance section | Michael Chen |
| 2.0.0 | Apr 15, 2023 | Process optimization and automation | Emma Rodriguez |
| 2.1.0 | Jun 20, 2023 | Updated KPIs and risk mitigation | Sarah Johnson |

## Appendices

### Appendix A: Templates and Forms
- Customer Welcome Email Template
- Discovery Call Questionnaire
- Implementation Kickoff Checklist
- Go-Live Readiness Assessment

### Appendix B: Contact Information
- Legal Team: legal@company.com
- IT Support: support@company.com
- Compliance Officer: compliance@company.com

### Appendix C: Related Documents
- Sales Process Documentation (DOC-002)
- Customer Success Framework (DOC-003)
- Contract Management Procedures (DOC-004)
`,
  category: 'Standard Operating Procedure',
  type: 'Process Documentation',
  author: {
    name: 'Sarah Johnson',
    avatar: '',
    role: 'Process Analyst'
  },
  status: 'approved',
  version: '2.1.0',
  created: '2023-01-15',
  updated: '2023-06-20',
  readTime: 8,
  tags: ['Customer Success', 'Onboarding', 'Sales', 'SOP'],
  starred: true,
  bookmarked: false,
  views: 124,
  likes: 15,
  comments: 3,
  toc: [
    { id: 'document-information', title: 'Document Information', level: 1 },
    { id: 'purpose', title: 'Purpose', level: 1 },
    { id: 'scope', title: 'Scope', level: 1 },
    { id: 'definitions', title: 'Definitions', level: 1 },
    { id: 'responsibilities', title: 'Responsibilities', level: 1 },
    { id: 'process-overview', title: 'Process Overview', level: 1 },
    { id: 'phase-1', title: 'Phase 1: Lead Capture and Initial Contact', level: 2 },
    { id: 'phase-2', title: 'Phase 2: Needs Assessment', level: 2 },
    { id: 'phase-3', title: 'Phase 3: Solution Presentation', level: 2 },
    { id: 'phase-4', title: 'Phase 4: Contract Negotiation', level: 2 },
    { id: 'phase-5', title: 'Phase 5: Implementation Planning', level: 2 },
    { id: 'phase-6', title: 'Phase 6: System Setup and Configuration', level: 2 },
    { id: 'phase-7', title: 'Phase 7: Training and Enablement', level: 2 },
    { id: 'phase-8', title: 'Phase 8: Go-Live and Handoff', level: 2 },
    { id: 'kpis', title: 'Key Performance Indicators', level: 1 },
    { id: 'compliance', title: 'Compliance Requirements', level: 1 },
    { id: 'risk-management', title: 'Risk Management', level: 1 },
    { id: 'quality-assurance', title: 'Quality Assurance', level: 1 },
    { id: 'revision-history', title: 'Revision History', level: 1 },
    { id: 'appendices', title: 'Appendices', level: 1 },
    { id: 'appendix-a', title: 'Appendix A: Templates and Forms', level: 2 },
    { id: 'appendix-b', title: 'Appendix B: Contact Information', level: 2 },
    { id: 'appendix-c', title: 'Appendix C: Related Documents', level: 2 }
  ],
  contributors: [
    { name: 'Michael Chen', role: 'Sales Director', avatar: '' },
    { name: 'Emma Rodriguez', role: 'Customer Success Manager', avatar: '' },
    { name: 'David Kim', role: 'Implementation Specialist', avatar: '' }
  ],
  relatedDocs: [
    { id: 'doc-002', title: 'Sales Process Documentation' },
    { id: 'doc-003', title: 'Customer Success Framework' },
    { id: 'doc-004', title: 'Contract Management Procedures' }
  ],
  metrics: {
    efficiency: 87,
    compliance: 94,
    adoption: 78
  },
  // New fields for intelligent process optimization
  automationPotential: 65,
  bottleneckRisk: 'Medium',
  lastOptimization: '2023-05-15',
  nextReview: '2023-12-20',
  // AI recommendations based on PRD requirements
  recommendations: [
    {
      id: 'rec-001',
      title: 'Automate Contract Workflow',
      description: 'Implement e-signature solution to reduce negotiation time by 40%',
      impact: 'High',
      effort: 'Low',
      roi: '240%',
      category: 'Automation'
    },
    {
      id: 'rec-002',
      title: 'Standardize Handoff Procedures',
      description: 'Create checklist to reduce miscommunication between teams',
      impact: 'High',
      effort: 'Medium',
      roi: '180%',
      category: 'Process Improvement'
    },
    {
      id: 'rec-003',
      title: 'Add Validation Checkpoints',
      description: 'Implement data validation to reduce incomplete submissions',
      impact: 'Medium',
      effort: 'Low',
      roi: '120%',
      category: 'Risk Mitigation'
    }
  ],
  // Compliance status based on PRD requirements
  complianceStatus: {
    gdpr: { status: 'compliant', lastAudit: '2023-05-01' },
    soc2: { status: 'compliant', lastAudit: '2023-04-15' },
    hipaa: { status: 'not_applicable', lastAudit: null }
  },
  // Process visualization data
  processFlow: [
    { 
      id: 'step-1', 
      name: 'Lead Capture', 
      status: 'completed', 
      duration: '2h', 
      automation: 80,
      compliance: 100
    },
    { 
      id: 'step-2', 
      name: 'Needs Assessment', 
      status: 'completed', 
      duration: '24h', 
      automation: 60,
      compliance: 95
    },
    { 
      id: 'step-3', 
      name: 'Solution Presentation', 
      status: 'completed', 
      duration: '48h', 
      automation: 40,
      compliance: 90
    },
    { 
      id: 'step-4', 
      name: 'Contract Negotiation', 
      status: 'in-progress', 
      duration: '5.2d', 
      automation: 20,
      compliance: 85
    },
    { 
      id: 'step-5', 
      name: 'Implementation Planning', 
      status: 'pending', 
      duration: '2d', 
      automation: 30,
      compliance: 95
    },
    { 
      id: 'step-6', 
      name: 'System Setup', 
      status: 'pending', 
      duration: '3d', 
      automation: 70,
      compliance: 100
    },
    { 
      id: 'step-7', 
      name: 'Training', 
      status: 'pending', 
      duration: '2d', 
      automation: 50,
      compliance: 90
    },
    { 
      id: 'step-8', 
      name: 'Go-Live', 
      status: 'pending', 
      duration: '1d', 
      automation: 90,
      compliance: 100
    }
  ]
}

// Mock suggestions data
const mockSuggestions = [
  {
    id: 'sug-001',
    documentId: 'doc-001',
    suggestedBy: 'John Smith',
    suggestedByEmail: 'john.smith@company.com',
    suggestion: 'Consider adding a section on customer onboarding for international clients with specific compliance requirements.',
    status: 'pending',
    createdAt: '2023-06-25',
    reviewedBy: null,
    reviewedAt: null
  },
  {
    id: 'sug-002',
    documentId: 'doc-001',
    suggestedBy: 'Lisa Johnson',
    suggestedByEmail: 'lisa.johnson@company.com',
    suggestion: 'The timeline for contract negotiation seems long. We might be able to reduce this by implementing a standardized contract template.',
    status: 'approved',
    createdAt: '2023-06-15',
    reviewedBy: 'Sarah Johnson',
    reviewedAt: '2023-06-18'
  },
  {
    id: 'sug-003',
    documentId: 'doc-001',
    suggestedBy: 'Michael Brown',
    suggestedByEmail: 'michael.brown@company.com',
    suggestion: 'Add a checklist for the go-live process to ensure all steps are completed consistently.',
    status: 'declined',
    createdAt: '2023-06-10',
    reviewedBy: 'Sarah Johnson',
    reviewedAt: '2023-06-12',
    declineReason: 'This is already covered in the Implementation Kickoff Checklist in Appendix A.'
  }
]

// Helper function to get initials from name
const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function BusinessDocumentationViewPage() {
  const params = useParams()
  const navigate = useNavigate()
  const documentId = params.id as string
  
  // In a real app, this would fetch from an API
  const document = mockDocument
  const suggestions = mockSuggestions
  
  const [isStarred, setIsStarred] = useState(document.starred)
  const [isBookmarked, setIsBookmarked] = useState(document.bookmarked)
  const [activeTab, setActiveTab] = useState('content')
  const [showToc, setShowToc] = useState(true)
  const [copied, setCopied] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [processStatus, setProcessStatus] = useState('active')
  const [selectedMetric, setSelectedMetric] = useState('efficiency')
  const contentRef = useRef<HTMLDivElement>(null)

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Navigate to edit page
  const handleEdit = () => {
    // Navigate to the edit page
    navigate(`/dashboard/documentation/${documentId}/edit`)
  }

  // Handle change suggestions
  const [showSuggestionModal, setShowSuggestionModal] = useState(false)
  const [suggestionText, setSuggestionText] = useState('')

  const handleSuggestChanges = () => {
    setShowSuggestionModal(true)
  }

  const submitSuggestion = () => {
    // In a real app, this would send the suggestion to the backend
    console.log('Suggestion submitted:', suggestionText)
    setShowSuggestionModal(false)
    setSuggestionText('')
  }

  // Handle suggestion approval/decline
  const [pendingSuggestions, setPendingSuggestions] = useState(suggestions.filter(s => s.status === 'pending'))
  const [approvedSuggestions, setApprovedSuggestions] = useState(suggestions.filter(s => s.status === 'approved'))
  const [declinedSuggestions, setDeclinedSuggestions] = useState(suggestions.filter(s => s.status === 'declined'))
  const [showDeclineModal, setShowDeclineModal] = useState(false)
  const [currentSuggestionId, setCurrentSuggestionId] = useState('')
  const [declineReason, setDeclineReason] = useState('')

  const approveSuggestion = (suggestionId: string) => {
    // In a real app, this would update the suggestion status on the backend
    console.log('Approve suggestion:', suggestionId)
    setPendingSuggestions(prev => prev.filter(s => s.id !== suggestionId))
    const approved = suggestions.find(s => s.id === suggestionId)
    if (approved) {
      setApprovedSuggestions(prev => [...prev, {...approved, status: 'approved', reviewedBy: document.author.name, reviewedAt: new Date().toISOString().split('T')[0]}])
    }
  }

  const openDeclineModal = (suggestionId: string) => {
    setCurrentSuggestionId(suggestionId)
    setShowDeclineModal(true)
  }

  const submitDecline = () => {
    // In a real app, this would update the suggestion status on the backend
    console.log('Decline suggestion:', currentSuggestionId, 'Reason:', declineReason)
    setPendingSuggestions(prev => prev.filter(s => s.id !== currentSuggestionId))
    const declined = suggestions.find(s => s.id === currentSuggestionId)
    if (declined) {
      setDeclinedSuggestions(prev => [...prev, {...declined, status: 'declined', reviewedBy: document.author.name, reviewedAt: new Date().toISOString().split('T')[0], declineReason}])
    }
    setShowDeclineModal(false)
    setDeclineReason('')
  }

  // Simple markdown renderer with syntax highlighting
  const renderers = {
    code: ({ node, inline, className, children, ...props }: any) => {
      const match = /language-(\w+)/.exec(className || '')
      return !inline && match ? (
        <SyntaxHighlighter
          style={oneDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      )
    },
    h1: ({ node, ...props }: any) => <h1 className="text-3xl font-bold mt-8 mb-4 pb-2 border-b border-border" {...props} />,
    h2: ({ node, ...props }: any) => <h2 className="text-2xl font-semibold mt-6 mb-3 pb-1 border-b border-border/50" {...props} />,
    h3: ({ node, ...props }: any) => <h3 className="text-xl font-medium mt-5 mb-2" {...props} />,
    p: ({ node, ...props }: any) => <p className="mb-4 leading-relaxed" {...props} />,
    ul: ({ node, ...props }: any) => <ul className="mb-4 ml-6 list-disc" {...props} />,
    ol: ({ node, ...props }: any) => <ol className="mb-4 ml-6 list-decimal" {...props} />,
    li: ({ node, ...props }: any) => <li className="mb-1" {...props} />,
    a: ({ node, ...props }: any) => <a className="text-primary hover:underline" {...props} />,
    blockquote: ({ node, ...props }: any) => <blockquote className="border-l-4 border-primary pl-4 italic my-4" {...props} />,
    table: ({ node, ...props }: any) => <table className="min-w-full border border-border rounded-lg overflow-hidden my-4" {...props} />,
    th: ({ node, ...props }: any) => <th className="bg-muted px-4 py-2 text-left font-semibold" {...props} />,
    td: ({ node, ...props }: any) => <td className="border-t border-border px-4 py-2" {...props} />
  }

  // Toggle fullscreen mode
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  // Get status badge class
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'non_compliant':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'pending':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'connected':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'disconnected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  // Get process step status class
  const getProcessStepClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white'
      case 'in-progress':
        return 'bg-blue-500 text-white'
      case 'pending':
        return 'bg-muted text-muted-foreground'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className={`flex h-full ${isFullscreen ? 'fixed inset-0 z-50 bg-background' : ''}`}>
      {/* Sidebar with Table of Contents */}
      <div className={`${showToc ? 'w-64' : 'w-0'} bg-card border-r border-border flex flex-col transition-all duration-300 overflow-hidden`}>
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Contents</h2>
            <button 
              onClick={() => setShowToc(false)}
              className="p-1 hover:bg-accent rounded-md"
            >
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-1">
            {document.toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`block py-1.5 px-2 rounded text-sm hover:bg-accent transition-colors ${
                  item.level === 1 ? 'font-medium pl-2' : 'pl-6 text-muted-foreground'
                }`}
              >
                {item.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-card border-b border-border p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard/documentation" 
                className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to Documentation</span>
              </Link>
              
              <div className="hidden lg:block w-px h-6 bg-border"></div>
              
              <div>
                <h1 className="text-xl md:text-2xl font-bold">{document.title}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {document.description}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                <Printer className="h-4 w-4 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                <Download className="h-4 w-4 text-muted-foreground" />
              </button>
              <button 
                onClick={copyLink}
                className="p-2 hover:bg-accent rounded-lg transition-colors relative"
              >
                <Share2 className="h-4 w-4 text-muted-foreground" />
                {copied && (
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                    Link copied!
                  </span>
                )}
              </button>
              <button 
                onClick={handleEdit}
                className="p-2 hover:bg-accent rounded-lg transition-colors"
              >
                <Edit3 className="h-4 w-4 text-muted-foreground" />
              </button>
              <button 
                onClick={() => setIsStarred(!isStarred)}
                className={`p-2 rounded-lg transition-colors ${
                  isStarred 
                    ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400' 
                    : 'hover:bg-accent'
                }`}
              >
                <Star className={`h-4 w-4 ${isStarred ? 'fill-current' : ''}`} />
              </button>
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-colors ${
                  isBookmarked 
                    ? 'bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400' 
                    : 'hover:bg-accent'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
              <button 
                onClick={toggleFullscreen}
                className="p-2 hover:bg-accent rounded-lg transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Maximize2 className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Document Info Bar */}
        <div className="bg-muted border-b border-border p-3">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>{document.author.name}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Updated {document.updated}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{document.readTime} min read</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Eye className="h-4 w-4" />
              <span>{document.views} views</span>
            </div>
            <div className="flex items-center gap-2">
              {document.tags.map((tag, index) => (
                <span key={index} className="px-2 py-1 bg-background text-xs rounded-full border border-border">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs - Business-focused layout */}
        <div className="bg-card border-b border-border">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'content'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <FileText className="h-4 w-4 inline mr-2" />
              Document Content
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'details'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Layers className="h-4 w-4 inline mr-2" />
              Document Details
            </button>
            <button
              onClick={() => setActiveTab('process')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'process'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Workflow className="h-4 w-4 inline mr-2" />
              Process Intelligence
            </button>
            <button
              onClick={() => setActiveTab('compliance')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'compliance'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Shield className="h-4 w-4 inline mr-2" />
              Compliance
            </button>
            <button
              onClick={() => setActiveTab('collaboration')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'collaboration'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Users className="h-4 w-4 inline mr-2" />
              Collaboration
            </button>
          </div>
        </div>

        {/* Tab Content - Business-focused layout */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Document Content Tab */}
          {activeTab === 'content' && (
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="prose max-w-none bg-card p-6 rounded-xl border border-border">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]} 
                    components={renderers}
                  >
                    {document.content}
                  </ReactMarkdown>
                </div>
              </div>
              
              {/* Sidebar for metadata */}
              <div className="w-full lg:w-64 space-y-6">
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-primary" />
                    <span>Document Details</span>
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Document ID</span>
                      <span className="font-medium">{document.id.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <span>{document.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <span>{document.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Version</span>
                      <span>{document.version}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusClass(document.status)}`}>
                        {document.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Effective Date</span>
                      <span>{document.updated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Next Review</span>
                      <span>{document.nextReview}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span>Related Documents</span>
                  </h3>
                  <div className="space-y-2">
                    {document.relatedDocs.map((relatedDoc, index) => (
                      <Link
                        key={index}
                        to={`/dashboard/documentation/${relatedDoc.id}`}
                        className="block p-3 rounded-md hover:bg-accent transition-colors group border border-border"
                      >
                        <h4 className="text-sm font-medium group-hover:text-primary transition-colors">
                          {relatedDoc.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Document Details Tab */}
          {activeTab === 'details' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>Document Information</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Document ID</p>
                      <p className="font-medium">{document.id.toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Title</p>
                      <p className="font-medium">{document.title}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Description</p>
                      <p className="font-medium">{document.description}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{document.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Document Type</p>
                      <p className="font-medium">{document.type}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <span>Version Control</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Version</p>
                      <p className="font-medium">{document.version}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(document.status)}`}>
                        {document.status === 'approved' ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : document.status === 'review' ? (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        ) : null}
                        {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p className="font-medium">{document.created}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Updated</p>
                      <p className="font-medium">{document.updated}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Next Review</p>
                      <p className="font-medium">{document.nextReview}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary" />
                  <span>Classification</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {document.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full flex items-center">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Contributors</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                      {getInitials(document.author.name)}
                    </div>
                    <div>
                      <p className="font-medium">{document.author.name}</p>
                      <p className="text-sm text-muted-foreground">{document.author.role}</p>
                    </div>
                  </div>
                  
                  {document.contributors.map((contributor, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                        {getInitials(contributor.name)}
                      </div>
                      <div>
                        <p className="font-medium">{contributor.name}</p>
                        <p className="text-sm text-muted-foreground">{contributor.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Process Intelligence Tab */}
          {activeTab === 'process' && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Workflow className="h-5 w-5 text-primary" />
                  <span>Process Intelligence Dashboard</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Efficiency Score</h3>
                      <Zap className="h-5 w-5 text-yellow-500" />
                    </div>
                    <div className="mt-2">
                      <span className="text-2xl font-bold">{document.metrics.efficiency}%</span>
                      <div className="w-full bg-secondary rounded-full h-2 mt-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${document.metrics.efficiency}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Compliance</h3>
                      <Shield className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="mt-2">
                      <span className="text-2xl font-bold">{document.metrics.compliance}%</span>
                      <div className="w-full bg-secondary rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${document.metrics.compliance}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Adoption Rate</h3>
                      <Users className="h-5 w-5 text-purple-500" />
                    </div>
                    <div className="mt-2">
                      <span className="text-2xl font-bold">{document.metrics.adoption}%</span>
                      <div className="w-full bg-secondary rounded-full h-2 mt-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full" 
                          style={{ width: `${document.metrics.adoption}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Automation Potential</h3>
                      <Settings className="h-5 w-5 text-teal-500" />
                    </div>
                    <div className="mt-2">
                      <span className="text-2xl font-bold">{document.automationPotential}%</span>
                      <div className="w-full bg-secondary rounded-full h-2 mt-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full" 
                          style={{ width: `${document.automationPotential}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Process Flow Visualization */}
                <div className="mt-6">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <GitGraph className="h-4 w-4" />
                    Process Flow Visualization
                  </h3>
                  <div className="bg-background border border-border rounded-lg p-4 overflow-x-auto">
                    <div className="flex gap-6 min-w-max">
                      {document.processFlow.map((step, index) => (
                        <div key={step.id} className="flex flex-col items-center min-w-[120px]">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${getProcessStepClass(step.status)}`}>
                            {step.status === 'completed' ? (
                              <CheckCircle className="h-6 w-6" />
                            ) : step.status === 'in-progress' ? (
                              <Activity className="h-6 w-6" />
                            ) : (
                              <div className="w-3 h-3 rounded-full bg-current" />
                            )}
                          </div>
                          <p className="text-sm font-medium text-center">{step.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{step.duration}</p>
                          <div className="flex gap-1 mt-2">
                            <div className="w-2 h-2 rounded-full bg-green-500" title={`Automation: ${step.automation}%`}></div>
                            <div className="w-2 h-2 rounded-full bg-blue-500" title={`Compliance: ${step.compliance}%`}></div>
                          </div>
                          {index < document.processFlow.length - 1 && (
                            <div className="absolute mt-6 ml-16 w-12 h-0.5 bg-border"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Risk Assessment and Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    <span>Risk Assessment</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg">
                      <div>
                        <p className="font-medium">Bottleneck Risk</p>
                        <p className="text-sm text-muted-foreground">Contract Negotiation phase</p>
                      </div>
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 text-xs rounded-full">
                        {document.bottleneckRisk}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg">
                      <div>
                        <p className="font-medium">Compliance Gap</p>
                        <p className="text-sm text-muted-foreground">Missing GDPR documentation</p>
                      </div>
                      <span className="px-2 py-1 bg-red-500/20 text-red-700 dark:text-red-300 text-xs rounded-full">
                        High
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg">
                      <div>
                        <p className="font-medium">Automation Opportunity</p>
                        <p className="text-sm text-muted-foreground">Welcome email sequence</p>
                      </div>
                      <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                        65% Potential
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-green-500" />
                    <span>AI Recommendations</span>
                </h3>
                  <div className="space-y-4">
                    {document.recommendations.slice(0, 2).map((rec) => (
                      <div key={rec.id} className="p-3 bg-green-500/10 rounded-lg">
                        <div className="flex items-start gap-2">
                          <Lightbulb className="h-4 w-4 text-green-500 mt-0.5" />
                          <div>
                            <p className="font-medium">{rec.title}</p>
                            <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-300 rounded-full">
                                ROI: {rec.roi}
                              </span>
                              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-300 rounded-full">
                                Effort: {rec.effort}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Compliance Tab */}
          {activeTab === 'compliance' && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <span>Compliance Status</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">GDPR</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusClass(document.complianceStatus.gdpr.status)}`}>
                        {document.complianceStatus.gdpr.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Data Protection Regulation</p>
                    <p className="text-xs mt-2">Last Audit: {document.complianceStatus.gdpr.lastAudit}</p>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">SOC 2</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusClass(document.complianceStatus.soc2.status)}`}>
                        {document.complianceStatus.soc2.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Security Standards</p>
                    <p className="text-xs mt-2">Last Audit: {document.complianceStatus.soc2.lastAudit}</p>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">HIPAA</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusClass(document.complianceStatus.hipaa.status)}`}>
                        {document.complianceStatus.hipaa.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Healthcare Privacy</p>
                    <p className="text-xs mt-2">Last Audit: {document.complianceStatus.hipaa.lastAudit || 'N/A'}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  <span>Compliance Risks</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-yellow-500/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Missing GDPR Documentation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Customer consent forms not properly documented in system</p>
                      <div className="flex gap-2 mt-2">
                        <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 rounded-full">
                          Medium Risk
                        </span>
                        <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
                          Due: 2023-07-15
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-4 bg-red-500/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Access Control Violation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Unauthorized access to customer PII detected</p>
                      <div className="flex gap-2 mt-2">
                        <span className="text-xs px-2 py-1 bg-red-500/20 text-red-700 dark:text-red-300 rounded-full">
                          High Risk
                        </span>
                        <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
                          Immediate Action Required
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-500" />
                  <span>Compliance Documentation</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                    <h4 className="font-medium">GDPR Compliance Checklist</h4>
                    <p className="text-sm text-muted-foreground mt-1">Completed: 12/15 items</p>
                    <div className="w-full bg-secondary rounded-full h-2 mt-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                    <h4 className="font-medium">SOC 2 Audit Preparation</h4>
                    <p className="text-sm text-muted-foreground mt-1">Completed: 8/10 items</p>
                    <div className="w-full bg-secondary rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Collaboration Tab */}
          {activeTab === 'collaboration' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-primary" />
                      <span>Comments ({document.comments})</span>
                    </h3>
                    <button 
                      onClick={handleSuggestChanges}
                      className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center gap-1"
                    >
                      <Lightbulb className="h-4 w-4" />
                      Suggest Changes
                    </button>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-medium">
                        Y
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">You</p>
                            <p className="text-xs text-muted-foreground">Just now</p>
                          </div>
                          <p className="text-sm">This is a great document! Very helpful for our onboarding process. I especially like the automation opportunities section.</p>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <Reply className="h-3 w-3" />
                            Reply
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            Like
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-foreground">Edit</button>
                          <button className="text-xs text-muted-foreground hover:text-foreground">Delete</button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                        {getInitials('Sarah Johnson')}
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">Sarah Johnson</p>
                            <p className="text-xs text-muted-foreground">2 days ago</p>
                          </div>
                          <p className="text-sm">Thanks for the feedback! I'm glad you found it helpful. Let me know if you have any suggestions for improvements.</p>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <Reply className="h-3 w-3" />
                            Reply
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            Like
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-medium">
                        MC
                      </div>
                      <div className="flex-1">
                        <div className="bg-muted rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">Michael Chen</p>
                            <p className="text-xs text-muted-foreground">1 week ago</p>
                          </div>
                          <p className="text-sm">This has been really useful for training new sales reps. One suggestion: could we add a section on objection handling?</p>
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <Reply className="h-3 w-3" />
                            Reply
                          </button>
                          <button className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                            <ThumbsUp className="h-3 w-3" />
                            Like
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t border-border pt-6 mt-6">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-medium">
                          Y
                        </div>
                        <div className="flex-1">
                          <textarea 
                            placeholder="Add a comment..."
                            className="w-full p-4 border border-input rounded-xl bg-background focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                            rows={3}
                          />
                          <div className="flex justify-end gap-2 mt-3">
                            <button className="px-4 py-2 text-sm border border-input rounded-lg hover:bg-accent">
                              Cancel
                            </button>
                            <button className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
                              Post Comment
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Suggestions Section */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <span>Change Suggestions</span>
                  </h3>
                  
                  {/* Pending Suggestions */}
                  {pendingSuggestions.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-medium text-muted-foreground mb-3">Pending Review</h4>
                      <div className="space-y-4">
                        {pendingSuggestions.map((suggestion) => (
                          <div key={suggestion.id} className="border border-border rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-medium">{suggestion.suggestedBy}</p>
                                <p className="text-xs text-muted-foreground">{suggestion.createdAt}</p>
                              </div>
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => approveSuggestion(suggestion.id)}
                                  className="px-3 py-1.5 text-xs bg-green-500 text-white rounded-md hover:bg-green-600"
                                >
                                  Approve
                                </button>
                                <button 
                                  onClick={() => openDeclineModal(suggestion.id)}
                                  className="px-3 py-1.5 text-xs bg-red-500 text-white rounded-md hover:bg-red-600"
                                >
                                  Decline
                                </button>
                              </div>
                            </div>
                            <p className="text-sm">{suggestion.suggestion}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Approved Suggestions */}
                  {approvedSuggestions.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-medium text-muted-foreground mb-3">Approved</h4>
                      <div className="space-y-4">
                        {approvedSuggestions.map((suggestion) => (
                          <div key={suggestion.id} className="border border-border rounded-lg p-4 bg-green-500/10">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-medium">{suggestion.suggestedBy}</p>
                                <p className="text-xs text-muted-foreground">{suggestion.createdAt}</p>
                              </div>
                              <span className="px-2 py-1 bg-green-500/20 text-green-700 dark:text-green-300 text-xs rounded-full">
                                Approved
                              </span>
                            </div>
                            <p className="text-sm mb-2">{suggestion.suggestion}</p>
                            <p className="text-xs text-muted-foreground">
                              Reviewed by {suggestion.reviewedBy} on {suggestion.reviewedAt}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Declined Suggestions */}
                  {declinedSuggestions.length > 0 && (
                    <div>
                      <h4 className="font-medium text-muted-foreground mb-3">Declined</h4>
                      <div className="space-y-4">
                        {declinedSuggestions.map((suggestion) => (
                          <div key={suggestion.id} className="border border-border rounded-lg p-4 bg-red-500/10">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-medium">{suggestion.suggestedBy}</p>
                                <p className="text-xs text-muted-foreground">{suggestion.createdAt}</p>
                              </div>
                              <span className="px-2 py-1 bg-red-500/20 text-red-700 dark:text-red-300 text-xs rounded-full">
                                Declined
                              </span>
                            </div>
                            <p className="text-sm mb-2">{suggestion.suggestion}</p>
                            {suggestion.declineReason && (
                              <p className="text-xs text-muted-foreground mb-1">
                                <span className="font-medium">Reason:</span> {suggestion.declineReason}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground">
                              Reviewed by {suggestion.reviewedBy} on {suggestion.reviewedAt}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {pendingSuggestions.length === 0 && approvedSuggestions.length === 0 && declinedSuggestions.length === 0 && (
                    <p className="text-muted-foreground text-center py-4">
                      No change suggestions yet. Be the first to suggest an improvement!
                    </p>
                  )}
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span>Activity Feed</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <Edit3 className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm"><span className="font-medium">You</span> edited the document</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                        <Star className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm"><span className="font-medium">Sarah Johnson</span> starred the document</p>
                        <p className="text-xs text-muted-foreground">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm"><span className="font-medium">Michael Chen</span> commented on the document</p>
                        <p className="text-xs text-muted-foreground">1 week ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>Contributors</span>
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium text-sm">
                        {getInitials(document.author.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{document.author.name}</p>
                        <p className="text-xs text-muted-foreground">{document.author.role}</p>
                      </div>
                    </div>
                    
                    {document.contributors.map((contributor, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm">
                          {getInitials(contributor.name)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{contributor.name}</p>
                          <p className="text-xs text-muted-foreground">{contributor.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-primary" />
                    <span>Share</span>
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-accent rounded-lg">
                      <Users className="h-4 w-4" />
                      <span>Share with team</span>
                    </button>
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-accent rounded-lg">
                      <LinkIcon className="h-4 w-4" />
                      <span>Copy link</span>
                    </button>
                    <button className="w-full flex items-center gap-2 p-2 hover:bg-accent rounded-lg">
                      <ExternalLink className="h-4 w-4" />
                      <span>Export to PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Toggle TOC Button */}
      {!showToc && (
        <button 
          onClick={() => setShowToc(true)}
          className="fixed left-4 top-1/2 transform -translate-y-1/2 p-2 bg-card border border-border rounded-r-lg shadow-md hover:bg-accent transition-colors z-10"
        >
          <Menu className="h-4 w-4 text-muted-foreground" />
        </button>
      )}
      
      {/* Suggestion Modal */}
      {showSuggestionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Suggest Changes</h3>
                <button 
                  onClick={() => setShowSuggestionModal(false)}
                  className="p-1 hover:bg-accent rounded-md"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-muted-foreground mb-4">
                Please describe your suggested changes to this document. Your suggestion will be reviewed by the document owners.
              </p>
              <textarea
                value={suggestionText}
                onChange={(e) => setSuggestionText(e.target.value)}
                placeholder="Describe your suggested changes..."
                className="w-full p-3 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={6}
              />
              <div className="flex justify-end gap-2 mt-4">
                <button 
                  onClick={() => setShowSuggestionModal(false)}
                  className="px-4 py-2 text-sm border border-input rounded-lg hover:bg-accent"
                >
                  Cancel
                </button>
                <button 
                  onClick={submitSuggestion}
                  className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                >
                  Submit Suggestion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Decline Modal */}
      {showDeclineModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Decline Suggestion</h3>
                <button 
                  onClick={() => setShowDeclineModal(false)}
                  className="p-1 hover:bg-accent rounded-md"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-muted-foreground mb-4">
                Please provide a reason for declining this suggestion.
              </p>
              <textarea
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                placeholder="Reason for declining..."
                className="w-full p-3 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                rows={4}
              />
              <div className="flex justify-end gap-2 mt-4">
                <button 
                  onClick={() => setShowDeclineModal(false)}
                  className="px-4 py-2 text-sm border border-input rounded-lg hover:bg-accent"
                >
                  Cancel
                </button>
                <button 
                  onClick={submitDecline}
                  className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Decline Suggestion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}