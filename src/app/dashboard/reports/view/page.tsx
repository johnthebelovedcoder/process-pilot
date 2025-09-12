"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  Download, 
  Share2, 
  Printer, 
  Calendar, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Award,
  ChevronLeft,
  MoreVertical,
  Edit,
  Copy,
  Trash2
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"
import { PieChart as RechartsPieChart } from "@/components/charts/PieChart"
import { LineChart } from "@/components/charts/LineChart"

interface ReportDataPoint {
  date: string
  value: number
}

interface ReportDistribution {
  name: string
  value: number
}

const ViewReportPage = () => {
  const [reportId, setReportId] = React.useState("1")

  // Mock report data
  const processEfficiencyData: ReportDataPoint[] = [
    { date: "Jan 2023", value: 78 },
    { date: "Feb 2023", value: 81 },
    { date: "Mar 2023", value: 83 },
    { date: "Apr 2023", value: 85 },
    { date: "May 2023", value: 87 },
    { date: "Jun 2023", value: 88 },
    { date: "Jul 2023", value: 89 },
    { date: "Aug 2023", value: 91 }
  ]

  const complianceData: ReportDataPoint[] = [
    { date: "Jan 2023", value: 82 },
    { date: "Feb 2023", value: 84 },
    { date: "Mar 2023", value: 86 },
    { date: "Apr 2023", value: 88 },
    { date: "May 2023", value: 90 },
    { date: "Jun 2023", value: 91 },
    { date: "Jul 2023", value: 92 },
    { date: "Aug 2023", value: 94 }
  ]

  const roiData: ReportDataPoint[] = [
    { date: "Jan 2023", value: 0.8 },
    { date: "Feb 2023", value: 0.85 },
    { date: "Mar 2023", value: 0.88 },
    { date: "Apr 2023", value: 0.92 },
    { date: "May 2023", value: 0.95 },
    { date: "Jun 2023", value: 1.0 },
    { date: "Jul 2023", value: 1.05 },
    { date: "Aug 2023", value: 1.2 }
  ]

  const processDistribution: ReportDistribution[] = [
    { name: "Finance", value: 25 },
    { name: "HR", value: 18 },
    { name: "IT", value: 22 },
    { name: "Sales", value: 15 },
    { name: "Operations", value: 20 }
  ]

  const efficiencyDistribution: ReportDistribution[] = [
    { name: "90-100%", value: 35 },
    { name: "80-89%", value: 42 },
    { name: "70-79%", value: 18 },
    { name: "<70%", value: 5 }
  ]

  const handleDownload = (format: string) => {
    alert(`Downloading report in ${format} format...`)
  }

  const handleShare = () => {
    alert("Sharing report...")
  }

  const handlePrint = () => {
    alert("Printing report...")
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => window.history.back()}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Reports
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Process Performance Report</h1>
            <p className="text-muted-foreground mt-1">
              Generated on August 25, 2023 • Period: July 1 - July 31, 2023
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Edit Report
          </Button>
          <div className="relative group">
            <Button variant="outline">
              <MoreVertical className="h-4 w-4" />
            </Button>
            <div className="absolute right-0 mt-1 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <button 
                onClick={() => handleDownload('PDF')}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-accent"
              >
                <Copy className="h-4 w-4 inline mr-2" />
                Duplicate Report
              </button>
              <button 
                onClick={() => alert('Deleting report...')}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-accent text-red-600"
              >
                <Trash2 className="h-4 w-4 inline mr-2" />
                Delete Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Summary - Based on US7.2 */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-6">
        <div className="flex items-start space-x-4">
          <BarChart3 className="h-8 w-8 text-blue-600 mt-1" />
          <div>
            <h2 className="text-xl font-semibold text-blue-900 mb-2">Executive Summary (US7.2)</h2>
            <p className="text-blue-800 mb-4">
              This report provides a comprehensive analysis of process performance, highlighting key improvements 
              and quantifying business impact. Process efficiency has increased by 19.3% compared to last month, 
              resulting in an estimated $1.2M in annual savings.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-blue-700 font-semibold">89.2%</span>
                <p className="text-blue-600">process efficiency</p>
              </div>
              <div>
                <span className="text-blue-700 font-semibold">$1.2M</span>
                <p className="text-blue-600">annual savings</p>
              </div>
              <div>
                <span className="text-blue-700 font-semibold">94%</span>
                <p className="text-blue-600">compliance score</p>
              </div>
              <div>
                <span className="text-blue-700 font-semibold">Top 12%</span>
                <p className="text-blue-600">industry ranking</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Process Efficiency</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">89.2%</div>
            <p className="text-xs text-muted-foreground mt-1">+19.3% vs last month</p>
            <div className="mt-4 h-16 bg-muted/50 rounded flex items-end justify-around p-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-primary/30 rounded-t"
                  style={{ height: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Business Impact</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$1.2M</div>
            <p className="text-xs text-muted-foreground mt-1">Annual savings</p>
            <div className="mt-4 h-16 bg-muted/50 rounded flex items-end justify-around p-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-green-500 rounded-t"
                  style={{ height: `${70 + Math.random() * 30}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground mt-1">+12.3% vs last month</p>
            <div className="mt-4 h-16 bg-muted/50 rounded flex items-end justify-around p-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-purple-500 rounded-t"
                  style={{ height: `${80 + Math.random() * 20}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Process Efficiency Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart 
              data={processEfficiencyData}
              dataKey="value"
              xAxisKey="date"
              height={300}
              color="#3b82f6"
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Compliance Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart 
              data={complianceData}
              dataKey="value"
              xAxisKey="date"
              height={300}
              color="#8b5cf6"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Process Distribution by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <RechartsPieChart 
              data={processDistribution}
              dataKey="value"
              xAxisKey="name"
              height={300}
              colors={["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]}
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Efficiency Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <RechartsPieChart 
              data={efficiencyDistribution}
              dataKey="value"
              xAxisKey="name"
              height={300}
              colors={["#10b981", "#f59e0b", "#ef4444", "#9ca3af"]}
            />
          </CardContent>
        </Card>
      </div>

      {/* ROI Analysis */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>ROI & Business Impact Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <LineChart 
            data={roiData}
            dataKey="value"
            xAxisKey="date"
            height={300}
            color="#10b981"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <h3 className="font-medium text-green-900">Cost Savings</h3>
              </div>
              <p className="text-2xl font-bold text-green-800">$1.2M</p>
              <p className="text-sm text-green-700 mt-1">Annualized savings</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <h3 className="font-medium text-blue-900">Productivity Gain</h3>
              </div>
              <p className="text-2xl font-bold text-blue-800">22%</p>
              <p className="text-sm text-blue-700 mt-1">Faster process execution</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="h-5 w-5 text-purple-600" />
                <h3 className="font-medium text-purple-900">Risk Reduction</h3>
              </div>
              <p className="text-2xl font-bold text-purple-800">78%</p>
              <p className="text-sm text-purple-700 mt-1">Compliance incident reduction</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Industry Benchmarking */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Industry Benchmarking (US7.3)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <h3 className="font-medium text-blue-900">Performance Ranking</h3>
              </div>
              <p className="text-3xl font-bold text-blue-800">Top Quartile</p>
              <p className="text-sm text-blue-700 mt-1">9% above industry median</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>Your Organization</span>
                  <span>88%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500" style={{ width: '88%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Industry Median: 79%</span>
                  <span>Leader: 96%</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <h3 className="font-medium text-green-900">Efficiency Gain</h3>
              </div>
              <p className="text-3xl font-bold text-green-800">+22%</p>
              <p className="text-sm text-green-700 mt-1">vs industry average</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>Your Efficiency</span>
                  <span>89.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-green-600" style={{ width: '89.2%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Industry Avg: 73%</span>
                  <span>Leader: 96%</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-2 mb-3">
                <Award className="h-5 w-5 text-purple-600" />
                <h3 className="font-medium text-purple-900">Industry Position</h3>
              </div>
              <p className="text-3xl font-bold text-purple-800">Top 12%</p>
              <p className="text-sm text-purple-700 mt-1">Among similar organizations</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>Your Position</span>
                  <span>12th percentile</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-purple-600" style={{ width: '12%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Peer Group: 500 orgs</span>
                  <span>Target: Top 5%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button className="flex items-center gap-2" onClick={() => handleDownload('PDF')}>
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        <Button variant="outline" className="flex items-center gap-2" onClick={() => handleDownload('Excel')}>
          <Download className="h-4 w-4" />
          Export Data
        </Button>
        <Button variant="outline" className="flex items-center gap-2" onClick={handleShare}>
          <Share2 className="h-4 w-4" />
          Share
        </Button>
        <Button variant="outline" className="flex items-center gap-2" onClick={handlePrint}>
          <Printer className="h-4 w-4" />
          Print
        </Button>
      </div>
    </div>
  )
}

export default ViewReportPage