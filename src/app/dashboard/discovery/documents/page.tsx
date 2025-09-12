"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  FileText, 
  Upload, 
  Download, 
  FileCheck, 
  AlertTriangle, 
  Clock,
  Filter,
  Search,
  Eye
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"

interface DocumentFlow {
  id: string
  name: string
  type: string
  status: "processing" | "approved" | "rejected" | "pending"
  owner: string
  created: string
  lastModified: string
  approvalChain: ApprovalStep[]
  processingTime: string
  errorCount: number
}

interface ApprovalStep {
  id: string
  approver: string
  role: string
  status: "pending" | "approved" | "rejected"
  timestamp: string
  comments?: string
}

interface DocumentTrackingProps {
  className?: string
}

const DocumentTracking = React.forwardRef<HTMLDivElement, DocumentTrackingProps>(
  ({ className }, ref) => {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [statusFilter, setStatusFilter] = React.useState("all")

    const documents: DocumentFlow[] = [
      {
        id: "1",
        name: "Q3 Financial Report",
        type: "Financial",
        status: "approved",
        owner: "Sarah Wilson",
        created: "2023-08-15",
        lastModified: "2023-08-25",
        processingTime: "8 days",
        errorCount: 0,
        approvalChain: [
          { id: "1-1", approver: "John Doe", role: "Manager", status: "approved", timestamp: "2023-08-18" },
          { id: "1-2", approver: "Jane Smith", role: "Director", status: "approved", timestamp: "2023-08-20" },
          { id: "1-3", approver: "Mike Johnson", role: "VP", status: "approved", timestamp: "2023-08-25" }
        ]
      },
      {
        id: "2",
        name: "Employee Handbook Update",
        type: "HR",
        status: "pending",
        owner: "Emily Chen",
        created: "2023-08-20",
        lastModified: "2023-08-22",
        processingTime: "2 days",
        errorCount: 1,
        approvalChain: [
          { id: "2-1", approver: "Robert Brown", role: "HR Manager", status: "approved", timestamp: "2023-08-21" },
          { id: "2-2", approver: "Lisa Davis", role: "Legal", status: "pending", timestamp: "2023-08-22" },
          { id: "2-3", approver: "David Wilson", role: "CEO", status: "pending", timestamp: "" }
        ]
      },
      {
        id: "3",
        name: "Customer Contract Template",
        type: "Legal",
        status: "processing",
        owner: "Marcus Rodriguez",
        created: "2023-08-18",
        lastModified: "2023-08-24",
        processingTime: "6 days",
        errorCount: 0,
        approvalChain: [
          { id: "3-1", approver: "Amanda Lee", role: "Legal Counsel", status: "approved", timestamp: "2023-08-19" },
          { id: "3-2", approver: "Thomas Moore", role: "Compliance", status: "approved", timestamp: "2023-08-22" },
          { id: "3-3", approver: "Jennifer Park", role: "CLO", status: "pending", timestamp: "2023-08-24" }
        ]
      },
      {
        id: "4",
        name: "Marketing Campaign Brief",
        type: "Marketing",
        status: "rejected",
        owner: "Alex Turner",
        created: "2023-08-10",
        lastModified: "2023-08-15",
        processingTime: "5 days",
        errorCount: 2,
        approvalChain: [
          { id: "4-1", approver: "Sophia Garcia", role: "Marketing Manager", status: "approved", timestamp: "2023-08-12" },
          { id: "4-2", approver: "James Wilson", role: "CMO", status: "rejected", timestamp: "2023-08-15", comments: "Budget exceeds Q3 allocation" }
        ]
      }
    ]

    const getStatusColor = (status: string) => {
      switch (status) {
        case "approved":
          return "bg-green-100 text-green-800"
        case "rejected":
          return "bg-red-100 text-red-800"
        case "pending":
          return "bg-yellow-100 text-yellow-800"
        case "processing":
          return "bg-blue-100 text-blue-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const getStepStatusColor = (status: string) => {
      switch (status) {
        case "approved":
          return "text-green-600"
        case "rejected":
          return "text-red-600"
        case "pending":
          return "text-yellow-600"
        default:
          return "text-gray-600"
      }
    }

    const filteredDocuments = documents.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           doc.owner.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || doc.status === statusFilter
      return matchesSearch && matchesStatus
    })

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Document Flow Tracking</h1>
            <p className="text-muted-foreground">
              Monitor document-centric processes and approval chains
            </p>
          </div>
          <div className="flex gap-3">
            <Button className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Import Documents
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">Processed this month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">Awaiting action</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Errors Detected</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Document Processing Volume</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search documents..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8 pr-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                      />
                    </div>
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                    >
                      <option value="all">All Status</option>
                      <option value="processing">Processing</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Document</th>
                        <th className="text-left py-3 px-4">Owner</th>
                        <th className="text-left py-3 px-4">Type</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Processing Time</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDocuments.map((doc) => (
                        <tr key={doc.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div className="font-medium">{doc.name}</div>
                                <div className="text-xs text-muted-foreground">Created: {doc.created}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">{doc.owner}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                              {doc.type}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(doc.status)}`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">{doc.processingTime}</td>
                          <td className="py-3 px-4">
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Types Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  data={[
                    { type: "Financial", count: 342 },
                    { type: "HR", count: 287 },
                    { type: "Legal", count: 198 },
                    { type: "Marketing", count: 156 },
                    { type: "Operations", count: 264 }
                  ]}
                  dataKey="count"
                  xAxisKey="type"
                  height={250}
                  color="#8b5cf6"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Approval Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Approved</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "87%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Pending</span>
                    <span className="font-medium">11%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "11%" }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Rejected</span>
                    <span className="font-medium">2%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "2%" }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }
)

DocumentTracking.displayName = "DocumentTracking"

export { DocumentTracking }