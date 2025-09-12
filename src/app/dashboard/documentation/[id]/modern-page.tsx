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
  Link as LinkIcon
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

// Mock document data
const mockDocument = {
  id: 'doc-001',
  title: 'Customer Onboarding Process',
  description: 'Complete workflow for onboarding new customers from initial contact to active user',
  content: `# Customer Onboarding Process

## Overview
The customer onboarding process is a critical workflow that determines the success of customer relationships. This document outlines the complete process from lead capture to active user status.

## Process Steps

### 1. Lead Capture and Initial Contact
- Receive lead through marketing channels
- Send welcome email within 2 hours
- Assign account manager based on territory

### 2. Needs Assessment
- Schedule discovery call within 24 hours
- Document customer requirements and pain points
- Identify key stakeholders and decision makers

### 3. Solution Presentation
- Prepare customized solution proposal
- Conduct product demonstration
- Address specific customer concerns

### 4. Contract Negotiation
- Send contract for review
- Coordinate legal review if needed
- Obtain signed agreement

### 5. Implementation Planning
- Schedule kickoff meeting
- Define success metrics and KPIs
- Assign implementation team

### 6. System Setup and Configuration
- Create customer account
- Configure system settings
- Load initial data sets

### 7. Training and Enablement
- Conduct user training sessions
- Provide documentation and resources
- Assign customer success manager

### 8. Go-Live and Handoff
- Execute go-live checklist
- Monitor system performance
- Transition to customer success team

## Key Performance Indicators

| Metric | Target | Current |
|--------|--------|---------|
| Time to First Contact | < 2 hours | 1.5 hours |
| Discovery Call Scheduled | < 24 hours | 18 hours |
| Contract Signed | < 7 days | 5.2 days |
| Implementation Complete | < 14 days | 11 days |

## Compliance Requirements

This process must comply with:
- GDPR data protection regulations
- SOC 2 security standards
- Industry-specific requirements based on customer vertical

## Automation Opportunities

1. Welcome email sequence (currently manual)
2. Calendar scheduling integration
3. Contract e-signature workflow
4. Account provisioning automation

## Risk Mitigation

Potential risks and mitigation strategies:
- Delayed responses: Implement SLA monitoring dashboard
- Incomplete data: Add validation checkpoints
- Miscommunication: Standardize handoff procedures

## Code Example

Here's an example of how to implement the onboarding workflow in our system:

\`\`\`javascript
// Customer onboarding workflow
async function onboardCustomer(customerData) {
  try {
    // Step 1: Create customer account
    const account = await createAccount(customerData);
    
    // Step 2: Send welcome email
    await sendWelcomeEmail(account.email);
    
    // Step 3: Schedule discovery call
    const meeting = await scheduleDiscoveryCall(account.id);
    
    // Step 4: Assign account manager
    const manager = assignAccountManager(account.territory);
    
    return {
      success: true,
      account,
      meeting,
      manager
    };
  } catch (error) {
    console.error('Onboarding failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
}
\`\`\`

## Process Diagram

\`\`\`mermaid
graph TD
    A[Lead Capture] --> B[Initial Contact]
    B --> C[Needs Assessment]
    C --> D[Solution Presentation]
    D --> E[Contract Negotiation]
    E --> F[Implementation Planning]
    F --> G[System Setup]
    G --> H[Training]
    H --> I[Go-Live]
    I --> J[Handoff]
\`\`\`
`,
  category: 'Process Documentation',
  type: 'guide',
  author: {
    name: 'Sarah Johnson',
    avatar: '',
    role: 'HR Manager'
  },
  status: 'published',
  version: '2.1.0',
  created: '2023-01-15',
  updated: '2023-06-20',
  readTime: 8,
  tags: ['Customer Success', 'Onboarding', 'Sales'],
  starred: true,
  bookmarked: false,
  views: 124,
  likes: 15,
  comments: 3,
  toc: [
    { id: 'overview', title: 'Overview', level: 1 },
    { id: 'process-steps', title: 'Process Steps', level: 1 },
    { id: 'lead-capture', title: 'Lead Capture and Initial Contact', level: 2 },
    { id: 'needs-assessment', title: 'Needs Assessment', level: 2 },
    { id: 'solution-presentation', title: 'Solution Presentation', level: 2 },
    { id: 'contract-negotiation', title: 'Contract Negotiation', level: 2 },
    { id: 'implementation-planning', title: 'Implementation Planning', level: 2 },
    { id: 'system-setup', title: 'System Setup and Configuration', level: 2 },
    { id: 'training-enablement', title: 'Training and Enablement', level: 2 },
    { id: 'go-live-handoff', title: 'Go-Live and Handoff', level: 2 },
    { id: 'kpis', title: 'Key Performance Indicators', level: 1 },
    { id: 'compliance', title: 'Compliance Requirements', level: 1 },
    { id: 'automation', title: 'Automation Opportunities', level: 1 },
    { id: 'risk-mitigation', title: 'Risk Mitigation', level: 1 },
    { id: 'code-example', title: 'Code Example', level: 1 },
    { id: 'process-diagram', title: 'Process Diagram', level: 1 }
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
  }
}

// Helper function to get initials from name
const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function ModernProcessDocumentationViewPage() {
  const params = useParams()
  const documentId = params.id as string
  
  // In a real app, this would fetch from an API
  const document = mockDocument
  
  const [isStarred, setIsStarred] = useState(document.starred)
  const [isBookmarked, setIsBookmarked] = useState(document.bookmarked)
  const [activeTab, setActiveTab] = useState('content')
  const [showToc, setShowToc] = useState(true)
  const [copied, setCopied] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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

  return (
    <div className="flex h-full">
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
        <div className="bg-card border-b border-border p-6">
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
                <h1 className="text-2xl md:text-3xl font-bold">{document.title}</h1>
                <p className="text-muted-foreground mt-1">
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
              <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Document Info Bar */}
        <div className="bg-muted border-b border-border p-4">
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

        {/* Tabs */}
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
              Details & Metadata
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'comments'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Comments ({document.comments})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'history'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              History
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'content' && (
            <div className="flex gap-6 p-6">
              <div className="flex-1 max-w-4xl">
                <div className="prose max-w-none bg-card p-8 rounded-xl border border-border">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]} 
                    components={renderers}
                  >
                    {document.content}
                  </ReactMarkdown>
                </div>
              </div>
              
              {/* Quick Actions Sidebar */}
              <div className="w-64 space-y-6">
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <span>Quick Actions</span>
                  </h3>
                  <div className="space-y-2">
                    <Link 
                      to={`/dashboard/documentation/edit/${documentId}`}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                      <span>Edit Document</span>
                    </Link>
                    <button className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors">
                      <Copy className="h-4 w-4" />
                      <span>Duplicate</span>
                    </button>
                    <button className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors">
                      <Download className="h-4 w-4" />
                      <span>Export PDF</span>
                    </button>
                    <button className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors">
                      <Printer className="h-4 w-4" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>
                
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
                    <FileText className="h-4 w-4 text-primary" />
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
                
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <span>Process Metrics</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Efficiency Score</span>
                        <span className="font-medium">{document.metrics.efficiency}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${document.metrics.efficiency}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Compliance</span>
                        <span className="font-medium">{document.metrics.compliance}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${document.metrics.compliance}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Adoption Rate</span>
                        <span className="font-medium">{document.metrics.adoption}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${document.metrics.adoption}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'details' && (
            <div className="p-6 max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span>Document Information</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{document.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Document Type</p>
                      <p className="font-medium">{document.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Version</p>
                      <p className="font-medium">{document.version}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                        document.status === 'published' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                          : document.status === 'review' 
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' 
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                      }`}>
                        {document.status === 'published' ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : document.status === 'review' ? (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        ) : null}
                        {document.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <span>Metadata</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p className="font-medium">{document.created}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Updated</p>
                      <p className="font-medium">{document.updated}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Read Time</p>
                      <p className="font-medium">{document.readTime} minutes</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Views</p>
                      <p className="font-medium">{document.views.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card border border-border rounded-xl p-6 md:col-span-2">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Tag className="h-5 w-5 text-primary" />
                    <span>Tags</span>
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
              </div>
            </div>
          )}
          
          {activeTab === 'comments' && (
            <div className="p-6 max-w-2xl">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span>Comments ({document.comments})</span>
                </h3>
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
            </div>
          )}
          
          {activeTab === 'history' && (
            <div className="p-6 max-w-4xl">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" />
                  <span>Document History</span>
                </h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <div className="w-0.5 h-full bg-border -mt-1"></div>
                    </div>
                    <div className="pb-6 flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                          {getInitials('Sarah Johnson')}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Sarah Johnson</p>
                              <p className="text-sm text-muted-foreground">Updated document</p>
                            </div>
                            <p className="text-sm text-muted-foreground">2 hours ago</p>
                          </div>
                          <div className="mt-3">
                            <p className="font-medium">Version 2.1.0</p>
                            <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
                              <li>Added new section on compliance requirements</li>
                              <li>Updated KPI targets based on latest data</li>
                              <li>Improved formatting and readability</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-muted rounded-full border-2 border-border"></div>
                      <div className="w-0.5 h-full bg-border -mt-1"></div>
                    </div>
                    <div className="pb-6 flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-medium">
                          EC
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Emma Chen</p>
                              <p className="text-sm text-muted-foreground">Reviewed document</p>
                            </div>
                            <p className="text-sm text-muted-foreground">1 day ago</p>
                          </div>
                          <div className="mt-3">
                            <p className="font-medium">Version 2.0.1</p>
                            <p className="text-muted-foreground mt-2">Approved after review. Minor corrections made to typos.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-muted rounded-full border-2 border-border"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                          {getInitials('Sarah Johnson')}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Sarah Johnson</p>
                              <p className="text-sm text-muted-foreground">Created document</p>
                            </div>
                            <p className="text-sm text-muted-foreground">2 weeks ago</p>
                          </div>
                          <div className="mt-3">
                            <p className="font-medium">Version 1.0.0</p>
                            <p className="text-muted-foreground mt-2">Initial version of the customer onboarding process documentation.</p>
                          </div>
                        </div>
                      </div>
                    </div>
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
    </div>
  )
}