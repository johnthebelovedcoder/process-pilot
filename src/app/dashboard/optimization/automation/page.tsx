"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  Zap, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Brain,
  Settings,
  Play,
  Pause,
  BarChart3
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"

interface AutomationOpportunity {
  id: string
  process: string
  description: string
  complexity: "low" | "medium" | "high"
  roi: string
  timeSavings: string
  implementationEffort: string
  rpaCompatibility: number
  status: "identified" | "evaluated" | "planned" | "implemented"
}

interface AutomationDashboardProps {
  className?: string
}

const AutomationDashboard = React.forwardRef<HTMLDivElement, AutomationDashboardProps>(
  ({ className }, ref) => {
    const [opportunities, setOpportunities] = React.useState<AutomationOpportunity[]>([
      {
        id: "1",
        process: "Invoice Processing",
        description: "Automate invoice data extraction and approval routing",
        complexity: "medium",
        roi: "35-45%",
        timeSavings: "65%",
        implementationEffort: "3-4 weeks",
        rpaCompatibility: 92,
        status: "planned"
      },
      {
        id: "2",
        process: "Customer Onboarding",
        description: "Automate document collection and verification",
        complexity: "high",
        roi: "40-50%",
        timeSavings: "70%",
        implementationEffort: "6-8 weeks",
        rpaCompatibility: 85,
        status: "evaluated"
      },
      {
        id: "3",
        process: "Employee Offboarding",
        description: "Automate IT access revocation and equipment collection",
        complexity: "low",
        roi: "20-25%",
        timeSavings: "80%",
        implementationEffort: "1-2 weeks",
        rpaCompatibility: 95,
        status: "implemented"
      },
      {
        id: "4",
        process: "Purchase Order Approval",
        description: "Automate multi-level approval workflow",
        complexity: "medium",
        roi: "25-30%",
        timeSavings: "50%",
        implementationEffort: "4-5 weeks",
        rpaCompatibility: 88,
        status: "identified"
      },
      {
        id: "5",
        process: "Expense Reporting",
        description: "Automate expense data extraction and validation",
        complexity: "low",
        roi: "15-20%",
        timeSavings: "60%",
        implementationEffort: "2-3 weeks",
        rpaCompatibility: 90,
        status: "identified"
      }
    ])

    const getComplexityColor = (complexity: string) => {
      switch (complexity) {
        case "low":
          return "bg-green-100 text-green-800"
        case "medium":
          return "bg-yellow-100 text-yellow-800"
        case "high":
          return "bg-red-100 text-red-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const getStatusColor = (status: string) => {
      switch (status) {
        case "identified":
          return "bg-gray-100 text-gray-800"
        case "evaluated":
          return "bg-blue-100 text-blue-800"
        case "planned":
          return "bg-purple-100 text-purple-800"
        case "implemented":
          return "bg-green-100 text-green-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const handlePlanAutomation = (id: string) => {
      setOpportunities(prev => 
        prev.map(opp => 
          opp.id === id 
            ? { ...opp, status: "planned" } 
            : opp
        )
      )
    }

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Automation Opportunities</h1>
            <p className="text-muted-foreground">
              Identify and prioritize process automation candidates
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              AI Assessment
            </Button>
            <Button className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Configure RPA
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Opportunities</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">Identified processes</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg ROI</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">32%</div>
              <p className="text-xs text-muted-foreground">Annual return</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Time Savings</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">58%</div>
              <p className="text-xs text-muted-foreground">Avg. reduction</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">RPA Ready</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">Compatibility score</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Automation Candidates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {opportunities.map((opp) => (
                    <div key={opp.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">{opp.process}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {opp.description}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          {opp.status === "identified" && (
                            <Button 
                              size="sm" 
                              onClick={() => handlePlanAutomation(opp.id)}
                              className="flex items-center gap-1"
                            >
                              <Play className="h-3 w-3" />
                              Plan
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${getComplexityColor(opp.complexity)}`}>
                          {opp.complexity} complexity
                        </span>
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          ROI: {opp.roi}
                        </span>
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          Save {opp.timeSavings}
                        </span>
                        <span className="px-2 py-1 bg-muted text-xs rounded-full">
                          {opp.implementationEffort}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(opp.status)}`}>
                          {opp.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">RPA Compatibility:</span>
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                opp.rpaCompatibility > 90 ? "bg-green-500" : 
                                opp.rpaCompatibility > 70 ? "bg-yellow-500" : "bg-red-500"
                              }`} 
                              style={{ width: `${opp.rpaCompatibility}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{opp.rpaCompatibility}%</span>
                        </div>
                        <Button variant="outline" size="sm" className="flex items-center gap-1">
                          <Settings className="h-3 w-3" />
                          Configure
                        </Button>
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
                <CardTitle>ROI Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  data={[
                    { range: "10-20%", count: 4 },
                    { range: "20-30%", count: 8 },
                    { range: "30-40%", count: 6 },
                    { range: "40-50%", count: 3 },
                    { range: "50%+", count: 3 }
                  ]}
                  dataKey="count"
                  xAxisKey="range"
                  height={200}
                  color="#10b981"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Implementation Pipeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Q3 2023</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "30%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Q4 2023</span>
                    <span className="font-medium">5</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: "50%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Q1 2024</span>
                    <span className="font-medium">4</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "40%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Top Automation Candidates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {opportunities
                    .filter(opp => opp.roi.includes("40") || opp.roi.includes("50"))
                    .map((opp) => (
                      <div key={opp.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{opp.process}</p>
                          <p className="text-xs text-muted-foreground">Save {opp.timeSavings}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                            {opp.roi}
                          </span>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handlePlanAutomation(opp.id)}
                          >
                            Plan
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

AutomationDashboard.displayName = "AutomationDashboard"

export { AutomationDashboard }