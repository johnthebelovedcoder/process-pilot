"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Filter,
  Download,
  Eye,
  BarChart3
} from "lucide-react"
import { LineChart } from "@/components/charts/LineChart"
import { BarChart } from "@/components/charts/BarChart"

interface ExceptionPatternDetail {
  id: string
  pattern: string
  description: string
  frequencyData: { date: string; count: number }[]
  affectedProcesses: string[]
  rootCause: string
  recommendedAction: string
  severity: "critical" | "high" | "medium" | "low"
  status: "active" | "resolved" | "under_review"
}

interface PatternRecognitionProps {
  className?: string
}

const PatternRecognition = React.forwardRef<HTMLDivElement, PatternRecognitionProps>(
  ({ className }, ref) => {
    const [selectedPattern, setSelectedPattern] = React.useState<string | null>(null)

    const patterns: ExceptionPatternDetail[] = [
      {
        id: "1",
        pattern: "Manual Workaround in Invoice Approval",
        description: "Users are bypassing the automated approval workflow by sending emails directly to approvers",
        frequencyData: [
          { date: "Mon", count: 12 },
          { date: "Tue", count: 15 },
          { date: "Wed", count: 18 },
          { date: "Thu", count: 14 },
          { date: "Fri", count: 22 },
          { date: "Sat", count: 8 },
          { date: "Sun", count: 5 }
        ],
        affectedProcesses: ["Invoice Processing", "Purchase Order Approval"],
        rootCause: "Approval workflow is too complex with 7 approval levels",
        recommendedAction: "Simplify approval workflow to 3 levels with parallel approvals",
        severity: "high",
        status: "active"
      },
      {
        id: "2",
        pattern: "Duplicate Data Entry in CRM",
        description: "Sales representatives are entering the same customer data in multiple systems",
        frequencyData: [
          { date: "Mon", count: 8 },
          { date: "Tue", count: 11 },
          { date: "Wed", count: 9 },
          { date: "Thu", count: 13 },
          { date: "Fri", count: 16 },
          { date: "Sat", count: 4 },
          { date: "Sun", count: 2 }
        ],
        affectedProcesses: ["Customer Onboarding", "Lead Management"],
        rootCause: "No integration between marketing automation and CRM",
        recommendedAction: "Implement real-time sync between marketing platform and CRM",
        severity: "high",
        status: "active"
      },
      {
        id: "3",
        pattern: "Unauthorized System Access",
        description: "Users are accessing restricted systems through shared credentials",
        frequencyData: [
          { date: "Mon", count: 3 },
          { date: "Tue", count: 2 },
          { date: "Wed", count: 4 },
          { date: "Thu", count: 1 },
          { date: "Fri", count: 5 },
          { date: "Sat", count: 0 },
          { date: "Sun", count: 1 }
        ],
        affectedProcesses: ["Financial Reporting", "HR Systems"],
        rootCause: "Lack of proper role-based access controls",
        recommendedAction: "Implement RBAC and remove shared accounts",
        severity: "critical",
        status: "under_review"
      }
    ]

    const getSeverityColor = (severity: string) => {
      switch (severity) {
        case "critical":
          return "bg-red-100 text-red-800"
        case "high":
          return "bg-orange-100 text-orange-800"
        case "medium":
          return "bg-yellow-100 text-yellow-800"
        case "low":
          return "bg-green-100 text-green-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const getStatusColor = (status: string) => {
      switch (status) {
        case "active":
          return "bg-red-100 text-red-800"
        case "resolved":
          return "bg-green-100 text-green-800"
        case "under_review":
          return "bg-blue-100 text-blue-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const selectedPatternData = selectedPattern 
      ? patterns.find(p => p.id === selectedPattern) 
      : patterns[0]

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Exception Pattern Recognition</h1>
            <p className="text-muted-foreground">
              Advanced detection and analysis of process exceptions and workarounds
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Patterns</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Critical issues</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pattern Frequency</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">52/week</div>
              <p className="text-xs text-muted-foreground">Average occurrences</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Detection Rate</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">Patterns identified</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Detected Patterns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {patterns.map((pattern) => (
                    <div 
                      key={pattern.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedPattern === pattern.id 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:bg-muted/50"
                      }`}
                      onClick={() => setSelectedPattern(pattern.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-sm">{pattern.pattern}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(pattern.severity)}`}>
                          {pattern.severity}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                        {pattern.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(pattern.status)}`}>
                          {pattern.status.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {pattern.frequencyData.reduce((sum, day) => sum + day.count, 0)}/week
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            {selectedPatternData && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{selectedPatternData.pattern}</CardTitle>
                        <p className="text-muted-foreground mt-1">
                          {selectedPatternData.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(selectedPatternData.severity)}`}>
                          {selectedPatternData.severity} severity
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(selectedPatternData.status)}`}>
                          {selectedPatternData.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-medium mb-3">Frequency Trend</h3>
                        <LineChart 
                          data={selectedPatternData.frequencyData}
                          dataKey="count"
                          xAxisKey="date"
                          height={200}
                          color="#ef4444"
                        />
                      </div>
                      <div>
                        <h3 className="font-medium mb-3">Affected Processes</h3>
                        <div className="space-y-2">
                          {selectedPatternData.affectedProcesses.map((process, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-2 bg-muted rounded">
                              <BarChart3 className="h-4 w-4 text-muted-foreground" />
                              <span>{process}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Root Cause Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        {selectedPatternData.rootCause}
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>Recommended Action</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        {selectedPatternData.recommendedAction}
                      </p>
                      <Button className="mt-4 w-full">Create Improvement Task</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
)

PatternRecognition.displayName = "PatternRecognition"

export { PatternRecognition }