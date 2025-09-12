'use client'

import { useState } from 'react'
import { 
  HelpCircle, 
  Search, 
  BookOpen, 
  Video, 
  MessageCircle, 
  Mail, 
  FileText, 
  Youtube, 
  Lightbulb,
  Zap,
  Users,
  Settings,
  Database,
  BarChart3,
  Shield,
  Play,
  Download
} from 'lucide-react'

const helpTopics = [
  {
    id: 1,
    category: 'Getting Started',
    title: 'Quick Start Guide',
    description: 'Learn the basics of ProcessPilot and set up your first process',
    icon: Play,
    type: 'guide'
  },
  {
    id: 2,
    category: 'Process Discovery',
    title: 'How to Discover New Processes',
    description: 'Step-by-step instructions for discovering processes in your organization',
    icon: Search,
    type: 'guide'
  },
  {
    id: 3,
    category: 'Analytics',
    title: 'Understanding Process Metrics',
    description: 'Learn how to interpret the analytics and metrics in your dashboard',
    icon: BarChart3,
    type: 'guide'
  },
  {
    id: 4,
    category: 'Optimization',
    title: 'Process Optimization Best Practices',
    description: 'Tips and techniques for optimizing your business processes',
    icon: Zap,
    type: 'guide'
  },
  {
    id: 5,
    category: 'Integrations',
    title: 'Connecting to External Systems',
    description: 'How to integrate ProcessPilot with your existing tools and platforms',
    icon: Database,
    type: 'guide'
  }
]

const videoTutorials = [
  {
    id: 1,
    title: 'ProcessPilot Overview',
    duration: '5:22',
    thumbnail: 'overview',
    views: '1.2K'
  },
  {
    id: 2,
    title: 'Setting up Process Discovery',
    duration: '8:45',
    thumbnail: 'discovery',
    views: '850'
  },
  {
    id: 3,
    title: 'Creating Process Documentation',
    duration: '6:33',
    thumbnail: 'documentation',
    views: '720'
  },
  {
    id: 4,
    title: 'Using Analytics for Insights',
    duration: '10:15',
    thumbnail: 'analytics',
    views: '1.1K'
  }
]

const faqs = [
  {
    id: 1,
    question: 'How do I add team members to my account?',
    answer: 'You can add team members by going to Settings > Team Management and inviting them via email. They will receive an invitation to join your organization.'
  },
  {
    id: 2,
    question: 'What systems can ProcessPilot integrate with?',
    answer: 'ProcessPilot can integrate with over 50 enterprise applications including Salesforce, SAP, ServiceNow, Jira, Slack, and more. Visit the Integration Hub for a complete list.'
  },
  {
    id: 3,
    question: 'How often are process analytics updated?',
    answer: 'Process analytics are updated in real-time for active processes. Historical data is processed and available within 24 hours.'
  },
  {
    id: 4,
    question: 'Is my data secure with ProcessPilot?',
    answer: 'Yes, we take security seriously. All data is encrypted in transit and at rest, and we maintain SOC 2 Type II compliance. For more details, see our Security Center.'
  }
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  
  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id)
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Help Center</h1>
        <p className="text-muted-foreground mt-2">Find answers, watch tutorials, and get support</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={20} className="text-muted-foreground" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search help articles, tutorials, and FAQs..."
          className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card p-5 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-md bg-blue-100 text-blue-600 dark:bg-blue-900/30 flex items-center justify-center mb-4">
            <MessageCircle size={20} />
          </div>
          <h3 className="font-semibold mb-2">Contact Support</h3>
          <p className="text-sm text-muted-foreground mb-3">Get in touch with our support team for personalized assistance</p>
          <button className="text-sm text-primary hover:underline flex items-center gap-1">
            <Mail size={14} />
            Send Message
          </button>
        </div>
        
        <div className="bg-card p-5 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-md bg-green-100 text-green-600 dark:bg-green-900/30 flex items-center justify-center mb-4">
            <FileText size={20} />
          </div>
          <h3 className="font-semibold mb-2">Documentation</h3>
          <p className="text-sm text-muted-foreground mb-3">Browse our comprehensive documentation and API references</p>
          <button className="text-sm text-primary hover:underline">
            View Docs
          </button>
        </div>
        
        <div className="bg-card p-5 rounded-lg border border-border hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-md bg-purple-100 text-purple-600 dark:bg-purple-900/30 flex items-center justify-center mb-4">
            <Lightbulb size={20} />
          </div>
          <h3 className="font-semibold mb-2">Feature Requests</h3>
          <p className="text-sm text-muted-foreground mb-3">Suggest new features or improvements to existing functionality</p>
          <button className="text-sm text-primary hover:underline">
            Submit Idea
          </button>
        </div>
      </div>

      {/* Popular Topics */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-6">Popular Help Topics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {helpTopics.map((topic) => {
            const Icon = topic.icon
            return (
              <div 
                key={topic.id} 
                className="flex items-start gap-4 p-4 bg-background rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>
                <div>
                  <span className="text-xs font-medium text-primary">{topic.category}</span>
                  <h3 className="font-medium mt-1">{topic.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{topic.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Video Tutorials */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Video Tutorials</h2>
          <button className="flex items-center gap-2 text-sm text-primary hover:underline">
            <Youtube size={16} />
            View All Videos
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {videoTutorials.map((video) => (
            <div key={video.id} className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-40 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/20"></div>
                <Play size={32} className="text-white z-10" />
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium mb-1">{video.title}</h3>
                <p className="text-xs text-muted-foreground">{video.views} views</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-6">Frequently Asked Questions</h2>
        
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFaq(faq.id)}
                className="flex items-center justify-between w-full p-4 text-left bg-background hover:bg-accent/50 transition-colors"
              >
                <h3 className="font-medium">{faq.question}</h3>
                <div className="transform transition-transform duration-200">
                  {openFaq === faq.id ? '−' : '+'}
                </div>
              </button>
              {openFaq === faq.id && (
                <div className="p-4 bg-muted/50 border-t border-border">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Still Need Help?</h2>
            <p className="text-muted-foreground mt-1">Our support team is here to assist you</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
              <MessageCircle size={16} />
              Live Chat
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-md hover:bg-accent">
              <Mail size={16} />
              Email Support
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}