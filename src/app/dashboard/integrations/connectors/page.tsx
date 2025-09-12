"use client"

import * as React from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { 
  Link2, 
  Plus, 
  Search, 
  Filter,
  Download,
  Upload,
  Settings,
  Trash2,
  Play,
  Pause
} from "lucide-react"
import { Input } from "@/components/ui/Input"

interface Connector {
  id: string
  name: string
  category: string
  description: string
  version: string
  status: "active" | "inactive" | "deprecated"
  installed: boolean
  lastUpdated: string
  downloads: number
}

interface ConnectorManagementProps {
  className?: string
}

const ConnectorManagement = React.forwardRef<HTMLDivElement, ConnectorManagementProps>(
  ({ className }, ref) => {
    const [searchQuery, setSearchQuery] = React.useState("")
    const [categoryFilter, setCategoryFilter] = React.useState("all")
    const [connectors, setConnectors] = React.useState<Connector[]>([
      {
        id: "1",
        name: "Salesforce CRM Connector",
        category: "CRM",
        description: "Connect to Salesforce CRM for customer data synchronization",
        version: "2.4.1",
        status: "active",
        installed: true,
        lastUpdated: "2023-08-15",
        downloads: 12400
      },
      {
        id: "2",
        name: "SAP ERP Integration",
        category: "ERP",
        description: "Real-time integration with SAP ERP systems",
        version: "1.8.3",
        status: "active",
        installed: true,
        lastUpdated: "2023-08-10",
        downloads: 8900
      },
      {
        id: "3",
        name: "ServiceNow Connector",
        category: "ITSM",
        description: "Connect to ServiceNow for IT service management",
        version: "3.2.0",
        status: "active",
        installed: true,
        lastUpdated: "2023-08-05",
        downloads: 6700
      },
      {
        id: "4",
        name: "Slack Integration",
        category: "Communication",
        description: "Monitor Slack channels for process-related communications",
        version: "1.5.2",
        status: "active",
        installed: true,
        lastUpdated: "2023-07-28",
        downloads: 15600
      },
      {
        id: "5",
        name: "Google Workspace Connector",
        category: "Productivity",
        description: "Integrate with Google Workspace applications",
        version: "2.1.0",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-20",
        downloads: 9800
      },
      {
        id: "6",
        name: "Jira Integration",
        category: "Project Management",
        description: "Track project progress and issues in Jira",
        version: "1.9.4",
        status: "active",
        installed: true,
        lastUpdated: "2023-08-18",
        downloads: 7600
      },
      {
        id: "7",
        name: "Microsoft Dynamics CRM",
        category: "CRM",
        description: "Connect to Microsoft Dynamics CRM",
        version: "1.2.3",
        status: "deprecated",
        installed: false,
        lastUpdated: "2023-06-15",
        downloads: 3400
      },
      {
        id: "8",
        name: "Oracle ERP Cloud",
        category: "ERP",
        description: "Integration with Oracle ERP Cloud",
        version: "2.0.1",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-22",
        downloads: 5200
      },
      {
        id: "9",
        name: "Microsoft 365 Connector",
        category: "Productivity",
        description: "Connect to Microsoft Office 365 suite",
        version: "3.1.5",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-25",
        downloads: 18900
      },
      {
        id: "10",
        name: "Zendesk Support",
        category: "Customer Support",
        description: "Integrate customer support tickets and interactions",
        version: "2.3.4",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-21",
        downloads: 6400
      },
      {
        id: "11",
        name: "Workday HCM",
        category: "HR",
        description: "Human Capital Management integration with Workday",
        version: "1.7.8",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-19",
        downloads: 4200
      },
      {
        id: "12",
        name: "Tableau Analytics",
        category: "Analytics",
        description: "Connect to Tableau for advanced data visualization",
        version: "2.5.1",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-17",
        downloads: 3800
      },
      {
        id: "13",
        name: "AWS CloudTrail",
        category: "Cloud Infrastructure",
        description: "Monitor AWS cloud activity and security events",
        version: "1.4.2",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-16",
        downloads: 5600
      },
      {
        id: "14",
        name: "Azure Active Directory",
        category: "Identity",
        description: "Integrate with Azure AD for user management",
        version: "3.0.1",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-14",
        downloads: 7200
      },
      {
        id: "15",
        name: "Okta Identity",
        category: "Identity",
        description: "Single Sign-On and identity management with Okta",
        version: "2.2.3",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-13",
        downloads: 4800
      },
      {
        id: "16",
        name: "Confluence Wiki",
        category: "Documentation",
        description: "Integrate with Confluence for process documentation",
        version: "1.6.7",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-12",
        downloads: 5300
      },
      {
        id: "17",
        name: "GitHub Enterprise",
        category: "Development",
        description: "Connect to GitHub for development workflow tracking",
        version: "2.1.4",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-11",
        downloads: 6100
      },
      {
        id: "18",
        name: "GitLab CI/CD",
        category: "Development",
        description: "Integrate with GitLab for DevOps pipeline monitoring",
        version: "1.9.2",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-09",
        downloads: 3700
      },
      {
        id: "19",
        name: "QuickBooks Financial",
        category: "Financial",
        description: "Connect to QuickBooks for financial data integration",
        version: "2.4.0",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-08",
        downloads: 4500
      },
      {
        id: "20",
        name: "Netsuite ERP",
        category: "ERP",
        description: "Oracle NetSuite ERP system integration",
        version: "1.8.9",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-07",
        downloads: 3900
      },
      {
        id: "21",
        name: "HubSpot Marketing",
        category: "Marketing",
        description: "Connect to HubSpot for marketing campaign tracking",
        version: "2.0.5",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-06",
        downloads: 5100
      },
      {
        id: "22",
        name: "Marketo Automation",
        category: "Marketing",
        description: "Marketing automation platform integration",
        version: "1.7.3",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-04",
        downloads: 3200
      },
      {
        id: "23",
        name: "Zoom Meetings",
        category: "Communication",
        description: "Integrate Zoom meeting data for collaboration analytics",
        version: "1.5.8",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-03",
        downloads: 6700
      },
      {
        id: "24",
        name: "Teams Collaboration",
        category: "Communication",
        description: "Microsoft Teams integration for workplace analytics",
        version: "2.2.1",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-02",
        downloads: 8900
      },
      {
        id: "25",
        name: "Asana Projects",
        category: "Project Management",
        description: "Connect to Asana for project tracking and task management",
        version: "1.6.4",
        status: "active",
        installed: false,
        lastUpdated: "2023-08-01",
        downloads: 4300
      },
      {
        id: "26",
        name: "Monday.com Work OS",
        category: "Project Management",
        description: "Integrate with Monday.com for workflow visualization",
        version: "1.8.2",
        status: "active",
        installed: false,
        lastUpdated: "2023-07-31",
        downloads: 3800
      },
      {
        id: "27",
        name: "Freshdesk Support",
        category: "Customer Support",
        description: "Customer support ticketing system integration",
        version: "2.1.7",
        status: "active",
        installed: false,
        lastUpdated: "2023-07-30",
        downloads: 2900
      },
      {
        id: "28",
        name: "Adobe Analytics",
        category: "Analytics",
        description: "Connect to Adobe Analytics for digital experience insights",
        version: "1.9.5",
        status: "active",
        installed: false,
        lastUpdated: "2023-07-29",
        downloads: 3400
      },
      {
        id: "29",
        name: "Snowflake Data Warehouse",
        category: "Data Warehouse",
        description: "Integrate with Snowflake for advanced analytics",
        version: "3.1.2",
        status: "active",
        installed: false,
        lastUpdated: "2023-07-27",
        downloads: 5800
      },
      {
        id: "30",
        name: "Salesloft Sales Engagement",
        category: "Sales",
        description: "Sales engagement platform integration",
        version: "1.5.9",
        status: "active",
        installed: false,
        lastUpdated: "2023-07-26",
        downloads: 2700
      }
    ])

    const categories = ["all", "CRM", "ERP", "ITSM", "Communication", "Productivity", "Project Management", "Customer Support", "HR", "Analytics", "Cloud Infrastructure", "Identity", "Documentation", "Development", "Financial", "Marketing", "Data Warehouse", "Sales"]

    const getStatusColor = (status: string) => {
      switch (status) {
        case "active":
          return "bg-green-100 text-green-800"
        case "inactive":
          return "bg-yellow-100 text-yellow-800"
        case "deprecated":
          return "bg-red-100 text-red-800"
        default:
          return "bg-gray-100 text-gray-800"
      }
    }

    const handleInstall = (id: string) => {
      setConnectors(prev => 
        prev.map(connector => 
          connector.id === id 
            ? { ...connector, installed: true } 
            : connector
        )
      )
    }

    const handleUninstall = (id: string) => {
      setConnectors(prev => 
        prev.map(connector => 
          connector.id === id 
            ? { ...connector, installed: false } 
            : connector
        )
      )
    }

    const filteredConnectors = connectors.filter(connector => {
      const matchesSearch = connector.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           connector.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = categoryFilter === "all" || connector.category === categoryFilter
      return matchesSearch && matchesCategory
    })

    return (
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Connector Management</h1>
            <p className="text-muted-foreground">
              Browse, install, and manage system connectors
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/integrations/custom">
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Build Custom Connector
              </Button>
            </Link>
            <Button className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload Connector
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Library
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Connectors</CardTitle>
              <Link2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">30</div>
              <p className="text-xs text-muted-foreground">Available connectors</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Installed</CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <p className="text-xs text-muted-foreground">Active integrations</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloads</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">158.2K</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Categories</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">System categories</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle>Connector Library</CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search connectors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <select 
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredConnectors.map((connector) => (
                <div key={connector.id} className="border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <Link2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(connector.status)}`}>
                      {connector.status}
                    </span>
                  </div>
                  <h3 className="font-medium mb-1">{connector.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {connector.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-muted text-xs rounded">
                      {connector.category}
                    </span>
                    <span className="px-2 py-1 bg-muted text-xs rounded">
                      v{connector.version}
                    </span>
                    <span className="px-2 py-1 bg-muted text-xs rounded">
                      {connector.downloads.toLocaleString()} downloads
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">
                      Updated {connector.lastUpdated}
                    </span>
                    {connector.installed ? (
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleUninstall(connector.id)}
                          className="flex items-center gap-1"
                        >
                          <Pause className="h-3 w-3" />
                          Uninstall
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        size="sm" 
                        onClick={() => handleInstall(connector.id)}
                        className="flex items-center gap-1"
                      >
                        <Play className="h-3 w-3" />
                        Install
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }
)

ConnectorManagement.displayName = "ConnectorManagement"

export default ConnectorManagement