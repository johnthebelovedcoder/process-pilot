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
  Download
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"
import { PieChart } from "@/components/charts/PieChart"

interface ExceptionPattern {
  id: string
  process: string
  pattern: string
  frequency: number
  impact: "high" | "medium" | "low"
  firstDetected: string
  lastSeen: string
  status: "active" | "resolved" | "under_review"
}

interface ExceptionAnalysisProps {
  className?: string
}

const ExceptionAnalysis = React.forwardRef<HTMLDivElement, ExceptionAnalysisProps>(
  ({ className }, ref) => {
    const [patterns, setPatterns] = React.useState<ExceptionPattern[]>([
      {
        id: "1",
        process: "Invoice Processing",
        pattern: "Approval workflow delays",
        frequency: 42,
        impact: "high",
        firstDetected: "2023-05-15",
        lastSeen: "2 hours ago",
        status: "active"
      },
      {
        id: "2",
        process: "Customer Support Ticket",
        pattern: "Manual ticket assignment",
        frequency: 85,
        impact: "high",
        firstDetected: "2023-06-01",
        lastSeen: "30 minutes ago",
        status: "active"
      },
      {
        id: "3",
        process: "Employee Onboarding",
        pattern: "Document verification",
        frequency: 18,
        impact: "medium",
        firstDetected: "2023-05-20",
        lastSeen: "1 day ago",
        status: "under_review"
      },
      {
        id: "4",
        process: "Purchase Order Approval",
        pattern: "Budget override requests",
        frequency: 12,
        impact: "low",
        firstDetected: "2023-06-10",
        lastSeen: "3 days ago",
        status: "resolved"
      }
    ])

    const getImpactColor = (impact: string) => {
      switch (impact) {
        case "high":
          return "bg-red-100 text-red-800"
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

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Exception Pattern Analysis</h1>
            <p className="text-muted-foreground">
              Identify and analyze process exceptions and workarounds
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Exceptions</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">High-impact patterns</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Exception Frequency</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">157/week</div>
              <p className="text-xs text-muted-foreground">Average occurrences</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">68%</div>
              <p className="text-xs text-muted-foreground">Patterns resolved</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Exception Patterns Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  data={[
                    { name: "Jan", exceptions: 120 },
                    { name: "Feb", exceptions: 135 },
                    { name: "Mar", exceptions: 142 },
                    { name: "Apr", exceptions: 158 },
                    { name: "May", exceptions: 145 },
                    { name: "Jun", exceptions: 162 }
                  ]}
                  dataKey="exceptions"
                  xAxisKey="name"
                  height={300}
                  color="#ef4444"
                />
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Impact Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <PieChart 
                data={[
                  { name: "High Impact", value: 2 },
                  { name: "Medium Impact", value: 1 },
                  { name: "Low Impact", value: 1 }
                ]}
                height={250}
                colors={["#ef4444", "#f59e0b", "#10b981"]}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Exception Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Process</th>
                    <th className="text-left py-3 px-4">Pattern</th>
                    <th className="text-left py-3 px-4">Frequency</th>
                    <th className="text-left py-3 px-4">Impact</th>
                    <th className="text-left py-3 px-4">First Detected</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patterns.map((pattern) => (
                    <tr key={pattern.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{pattern.process}</td>
                      <td className="py-3 px-4">{pattern.pattern}</td>
                      <td className="py-3 px-4">{pattern.frequency}/week</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${getImpactColor(pattern.impact)}`}>
                          {pattern.impact.charAt(0).toUpperCase() + pattern.impact.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{pattern.firstDetected}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(pattern.status)}`}>
                          {pattern.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">Analyze</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
)

ExceptionAnalysis.displayName = "ExceptionAnalysis"

export { ExceptionAnalysis }