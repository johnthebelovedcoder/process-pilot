"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  Brain, 
  Zap, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  BarChart3
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"

interface Recommendation {
  id: string
  title: string
  description: string
  category: "efficiency" | "automation" | "compliance" | "cost"
  impact: "high" | "medium" | "low"
  roi: string
  confidence: number
  implementation: "easy" | "medium" | "complex"
  effort: string
  status: "pending" | "in-progress" | "implemented"
}

interface RecommendationEngineProps {
  className?: string
}

const RecommendationEngine = React.forwardRef<HTMLDivElement, RecommendationEngineProps>(
  ({ className }, ref) => {
    const [recommendations, setRecommendations] = React.useState<Recommendation[]>([
      {
        id: "1",
        title: "Automate Invoice Approval Workflow",
        description: "Implement AI-powered approval routing to reduce manual processing time by 65%",
        category: "automation",
        impact: "high",
        roi: "35-45%",
        confidence: 92,
        implementation: "medium",
        effort: "2-3 weeks",
        status: "pending"
      },
      {
        id: "2",
        title: "Optimize Customer Onboarding Process",
        description: "Streamline document collection and verification steps to reduce onboarding time by 40%",
        category: "efficiency",
        impact: "high",
        roi: "25-30%",
        confidence: 88,
        implementation: "easy",
        effort: "1-2 weeks",
        status: "in-progress"
      },
      {
        id: "3",
        title: "Implement SOX Compliance Monitoring",
        description: "Deploy continuous monitoring for financial process controls to ensure SOX compliance",
        category: "compliance",
        impact: "medium",
        roi: "Risk reduction",
        confidence: 95,
        implementation: "complex",
        effort: "4-6 weeks",
        status: "pending"
      },
      {
        id: "4",
        title: "Reduce Data Entry Redundancy",
        description: "Eliminate duplicate data entry between CRM and ERP systems through integration",
        category: "cost",
        impact: "medium",
        roi: "20-25%",
        confidence: 85,
        implementation: "medium",
        effort: "3-4 weeks",
        status: "pending"
      },
      {
        id: "5",
        title: "Automate Employee Offboarding",
        description: "Create automated workflow for IT access revocation and equipment collection",
        category: "automation",
        impact: "low",
        roi: "15-20%",
        confidence: 90,
        implementation: "easy",
        effort: "1 week",
        status: "implemented"
      }
    ])

    const getCategoryIcon = (category: string) => {
      switch (category) {
        case "efficiency":
          return <Zap className="h-4 w-4 text-blue-500" />
        case "automation":
          return <Brain className="h-4 w-4 text-purple-500" />
        case "compliance":
          return <CheckCircle className="h-4 w-4 text-green-500" />
        case "cost":
          return <DollarSign className="h-4 w-4 text-yellow-500" />
        default:
          return <Target className="h-4 w-4 text-gray-500" />
      }
    }

    const getCategoryColor = (category: string) => {
      switch (category) {
        case "efficiency":
          return "bg-blue-100 text-blue-800"
        case "automation":
          return "bg-purple-100 text-purple-800"
        case "compliance":
          return "bg-green-100 text-green-800"
        case "cost":
          return "bg-yellow-100 text-yellow-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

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
        case "pending":
          return "bg-gray-100 text-gray-800"
        case "in-progress":
          return "bg-blue-100 text-blue-800"
        case "implemented":
          return "bg-green-100 text-green-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const handleImplement = (id: string) => {
      setRecommendations(prev => 
        prev.map(rec => 
          rec.id === id 
            ? { ...rec, status: "in-progress" } 
            : rec
        )
      )
    }

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">AI-Powered Recommendations</h1>
            <p className="text-muted-foreground">
              Intelligent process improvement suggestions ranked by impact
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Refresh Recommendations
            </Button>
            <Button className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recommendations</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">New this week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Impact</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">90%</div>
              <p className="text-xs text-muted-foreground">Recommendation accuracy</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Potential ROI</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2.4M</div>
              <p className="text-xs text-muted-foreground">Annual savings</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Process Improvement Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendations.map((rec) => (
                    <div key={rec.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {getCategoryIcon(rec.category)}
                          </div>
                          <div>
                            <h3 className="font-medium">{rec.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {rec.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {rec.status === "pending" && (
                            <Button 
                              size="sm" 
                              onClick={() => handleImplement(rec.id)}
                              className="flex items-center gap-1"
                            >
                              <Zap className="h-3 w-3" />
                              Implement
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(rec.category)}`}>
                          {rec.category}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getImpactColor(rec.impact)}`}>
                          {rec.impact} impact
                        </span>
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          ROI: {rec.roi}
                        </span>
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          {rec.effort}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(rec.status)}`}>
                          {rec.status.replace('-', ' ')}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Confidence:</span>
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${rec.confidence}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{rec.confidence}%</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          Implementation: {rec.implementation}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommendation Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  data={[
                    { category: "Efficiency", count: 6 },
                    { category: "Automation", count: 8 },
                    { category: "Compliance", count: 4 },
                    { category: "Cost", count: 6 }
                  ]}
                  dataKey="count"
                  xAxisKey="category"
                  height={200}
                  color="#8b5cf6"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Implementation Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Pending</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gray-500 h-2 rounded-full" style={{ width: "50%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>In Progress</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "33%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Implemented</span>
                    <span className="font-medium">4</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "17%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Top Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendations
                    .filter(rec => rec.impact === "high")
                    .slice(0, 3)
                    .map((rec) => (
                      <div key={rec.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{rec.title}</p>
                          <p className="text-xs text-muted-foreground">ROI: {rec.roi}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                            {rec.confidence}%
                          </span>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleImplement(rec.id)}
                          >
                            Start
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }
)

RecommendationEngine.displayName = "RecommendationEngine"

export { RecommendationEngine }