'use client'

import { useState } from 'react'
import { Globe, Workflow, GitBranch, Shield } from 'lucide-react'
import BPMNViewer from '@/components/bpmn/BPMNViewer'
import LanguageSelector from '@/components/ui/LanguageSelector'
import { generateSampleBPMNProcess } from '@/lib/bpmn-generator'
import { translationService } from '@/lib/translations'

/**
 * Epic 2 Demo Component
 * Demonstrates all implemented features for Intelligent Process Documentation
 */
export default function Epic2Demo() {
  const [activeDemo, setActiveDemo] = useState('bpmn')
  const [currentLanguage, setCurrentLanguage] = useState('en')

  // Sample BPMN process
  const bpmnProcess = generateSampleBPMNProcess('Invoice Approval')

  // Translation demo
  const translate = (key: string) => translationService.translate(key)

  const demos = [
    {
      id: 'bpmn',
      title: 'BPMN 2.0 Diagrams',
      icon: Workflow,
      description: 'Interactive BPMN diagrams with zoom, pan, and export'
    },
    {
      id: 'i18n',
      title: 'Multi-Language Support',
      icon: Globe,
      description: '12 languages with real-time translation'
    },
    {
      id: 'version',
      title: 'Version Control',
      icon: GitBranch,
      description: 'Change tracking and impact analysis'
    },
    {
      id: 'access',
      title: 'Access Control',
      icon: Shield,
      description: 'Role-based permissions and security'
    }
  ]

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold mb-2">Epic 2: Intelligent Process Documentation</h1>
        <p className="text-muted-foreground">
          Comprehensive implementation of BPMN generation, multi-language support, version control, and access controls
        </p>
      </div>

      {/* Demo Navigation */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-4 gap-4">
          {demos.map((demo) => {
            const Icon = demo.icon
            return (
              <button
                key={demo.id}
                onClick={() => setActiveDemo(demo.id)}
                className={`p-6 rounded-lg border transition-all ${
                  activeDemo === demo.id
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
                }`}
              >
                <Icon className={`h-8 w-8 mx-auto mb-3 ${
                  activeDemo === demo.id ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <h3 className="font-semibold mb-2">{demo.title}</h3>
                <p className="text-sm text-muted-foreground">{demo.description}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Demo Content */}
      <div className="max-w-6xl mx-auto">
        {/* BPMN Demo */}
        {activeDemo === 'bpmn' && (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">BPMN 2.0 Diagram Generation & Visualization</h2>
            <div className="h-[500px] mb-4">
              <BPMNViewer process={bpmnProcess} className="h-full" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">✓</p>
                <p className="text-sm">BPMN 2.0 Compliant</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">5</p>
                <p className="text-sm">Export Formats</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">Interactive</p>
                <p className="text-sm">Zoom & Pan</p>
              </div>
            </div>
          </div>
        )}

        {/* Multi-Language Demo */}
        {activeDemo === 'i18n' && (
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Multi-Language Support</h2>
              <LanguageSelector onLanguageChange={(lang) => setCurrentLanguage(lang)} />
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Process Terminology</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['process', 'start', 'end', 'task', 'decision', 'approval'].map((key) => (
                    <div key={key} className="p-3 bg-secondary rounded-lg text-center">
                      <p className="text-sm text-muted-foreground capitalize">{key}</p>
                      <p className="font-medium">{translate(key)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Supported Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {translationService.getAvailableLanguages().map((lang) => (
                    <span
                      key={lang.code}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {lang.nativeName}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Version Control Demo */}
        {activeDemo === 'version' && (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">Version Control & Change Impact Analysis</h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Version 3.0</h3>
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                    Medium Impact
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Updated approval thresholds and added new validation step
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-green-600">+5 additions</span>
                  </div>
                  <div>
                    <span className="text-yellow-600">~12 modifications</span>
                  </div>
                  <div>
                    <span className="text-red-600">-2 deletions</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Features</h4>
                  <ul className="text-sm space-y-1">
                    <li>✓ Complete version history</li>
                    <li>✓ Change impact analysis</li>
                    <li>✓ Rollback capabilities</li>
                    <li>✓ Compliance tracking</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Impact Analysis</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Risk assessment</li>
                    <li>• Affected processes</li>
                    <li>• Department impact</li>
                    <li>• Rollback planning</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Access Control Demo */}
        {activeDemo === 'access' && (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">Role-Based Access Control (RBAC)</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">User Roles</h3>
                <div className="grid grid-cols-3 gap-4">
                  {['Viewer', 'Editor', 'Approver', 'Admin'].map((role) => (
                    <div key={role} className="p-4 border border-border rounded-lg">
                      <h4 className="font-medium">{role}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {role === 'Viewer' && 'Read-only access'}
                        {role === 'Editor' && 'Create & edit documents'}
                        {role === 'Approver' && 'Approve & publish'}
                        {role === 'Admin' && 'Full system control'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Permission Matrix</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-border rounded-lg">
                    <thead>
                      <tr className="bg-secondary">
                        <th className="text-left p-3 text-sm">Permission</th>
                        <th className="text-center p-3 text-sm">Viewer</th>
                        <th className="text-center p-3 text-sm">Editor</th>
                        <th className="text-center p-3 text-sm">Approver</th>
                        <th className="text-center p-3 text-sm">Admin</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['View Documents', '✓', '✓', '✓', '✓'],
                        ['Edit Documents', '✗', '✓', '✓', '✓'],
                        ['Approve Changes', '✗', '✗', '✓', '✓'],
                        ['Manage Users', '✗', '✗', '✗', '✓']
                      ].map((row, i) => (
                        <tr key={i} className="border-t border-border">
                          <td className="p-3 text-sm font-medium">{row[0]}</td>
                          {row.slice(1).map((cell, j) => (
                            <td key={j} className="p-3 text-center text-sm">
                              <span className={cell === '✓' ? 'text-green-600' : 'text-red-600'}>
                                {cell}
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Implementation Summary */}
      <div className="max-w-6xl mx-auto mt-12 bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
        <h2 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
          ✅ Epic 2: Implementation Complete
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">BPMN 2.0 Diagrams</p>
            <p className="text-sm text-green-700 dark:text-green-300">Auto-generated & interactive</p>
          </div>
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">Multi-Language</p>
            <p className="text-sm text-green-700 dark:text-green-300">12 languages supported</p>
          </div>
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">Version Control</p>
            <p className="text-sm text-green-700 dark:text-green-300">Change impact analysis</p>
          </div>
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">Access Control</p>
            <p className="text-sm text-green-700 dark:text-green-300">Role-based security</p>
          </div>
        </div>
      </div>
    </div>
  )
}