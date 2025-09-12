"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  Plus, 
  Upload, 
  Download, 
  Settings, 
  Play, 
  Pause, 
  Code, 
  Database,
  Server,
  Globe,
  Lock,
  Zap,
  FileJson,
  Terminal,
  Wrench
} from "lucide-react"
import { Select } from "@/components/ui/Select"

interface CustomConnectorConfig {
  id: string
  name: string
  description: string
  protocol: "REST" | "SOAP" | "GraphQL" | "Database" | "FTP" | "SFTP" | "Custom"
  authentication: "API Key" | "OAuth 2.0" | "Basic Auth" | "JWT" | "None" | "Custom"
  endpoint: string
  headers: { key: string; value: string }[]
  requestBody?: string
  testConnection: boolean
  status: "draft" | "testing" | "active" | "error"
}

const CustomConnectorPage = () => {
  const [connectorConfig, setConnectorConfig] = React.useState<CustomConnectorConfig>({
    id: "custom-1",
    name: "My Custom System",
    description: "Integration with our internal system",
    protocol: "REST",
    authentication: "API Key",
    endpoint: "https://api.example.com/v1/data",
    headers: [{ key: "Authorization", value: "Bearer YOUR_API_KEY" }],
    requestBody: "{\n  \"query\": \"SELECT * FROM processes\"\n}",
    testConnection: true,
    status: "draft"
  })

  const [headers, setHeaders] = React.useState([{ key: "Authorization", value: "Bearer YOUR_API_KEY" }])
  const [newHeader, setNewHeader] = React.useState({ key: "", value: "" })

  const addHeader = () => {
    if (newHeader.key && newHeader.value) {
      setHeaders([...headers, newHeader])
      setNewHeader({ key: "", value: "" })
    }
  }

  const removeHeader = (index: number) => {
    setHeaders(headers.filter((_, i) => i !== index))
  }

  const updateHeader = (index: number, field: "key" | "value", value: string) => {
    const updatedHeaders = [...headers]
    updatedHeaders[index][field] = value
    setHeaders(updatedHeaders)
  }

  const handleTestConnection = () => {
    // In a real implementation, this would test the connection
    alert("Testing connection to your custom system...")
  }

  const handleSaveConnector = async () => {
    try {
      const response = await fetch('/api/custom-connectors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(connectorConfig),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert('Custom connector configuration saved successfully!')
      } else {
        alert(`Error saving connector: ${result.message}`)
      }
    } catch (error) {
      console.error('Error saving connector:', error)
      alert('Error saving connector configuration')
    }
  }

  const handleDeployConnector = () => {
    // In a real implementation, this would deploy the connector
    alert("Custom connector deployed successfully!")
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Custom Connector Builder</h1>
          <p className="text-muted-foreground">
            Create custom integrations for in-house systems and specialized applications
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Import Configuration
          </Button>
          <Button className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Export Configuration
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Connector Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="connectorName">Connector Name</Label>
                  <Input
                    id="connectorName"
                    value={connectorConfig.name}
                    onChange={(e) => setConnectorConfig({ ...connectorConfig, name: e.target.value })}
                    placeholder="e.g., Internal HR System"
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="connectorDescription">Description</Label>
                  <Input
                    id="connectorDescription"
                    value={connectorConfig.description}
                    onChange={(e) => setConnectorConfig({ ...connectorConfig, description: e.target.value })}
                    placeholder="Brief description of the system"
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="protocol">Protocol</Label>
                  <Select 
                    value={connectorConfig.protocol} 
                    onChange={(e) => setConnectorConfig({ 
                      ...connectorConfig, 
                      protocol: e.target.value as any 
                    })}
                    options={[
                      { value: "REST", label: "REST API" },
                      { value: "SOAP", label: "SOAP Web Service" },
                      { value: "GraphQL", label: "GraphQL API" },
                      { value: "Database", label: "Database Connection" },
                      { value: "FTP", label: "FTP" },
                      { value: "SFTP", label: "SFTP" },
                      { value: "Custom", label: "Custom Protocol" }
                    ]}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="authentication">Authentication</Label>
                  <Select 
                    value={connectorConfig.authentication} 
                    onChange={(e) => setConnectorConfig({ 
                      ...connectorConfig, 
                      authentication: e.target.value as any 
                    })}
                    options={[
                      { value: "API Key", label: "API Key" },
                      { value: "OAuth 2.0", label: "OAuth 2.0" },
                      { value: "Basic Auth", label: "Basic Authentication" },
                      { value: "JWT", label: "JWT Token" },
                      { value: "None", label: "No Authentication" },
                      { value: "Custom", label: "Custom Authentication" }
                    ]}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="endpoint">Endpoint/Connection String</Label>
                <Input
                  id="endpoint"
                  value={connectorConfig.endpoint}
                  onChange={(e) => setConnectorConfig({ ...connectorConfig, endpoint: e.target.value })}
                  placeholder="https://api.example.com/v1/data or jdbc:mysql://localhost:3306/database"
                  className="mt-1"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center">
                  <Label>HTTP Headers</Label>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={addHeader}
                    className="flex items-center gap-1"
                  >
                    <Plus className="h-3 w-3" />
                    Add Header
                  </Button>
                </div>
                
                <div className="space-y-3 mt-2">
                  {headers.map((header, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={header.key}
                        onChange={(e) => updateHeader(index, "key", e.target.value)}
                        placeholder="Header name"
                        className="flex-1"
                      />
                      <Input
                        value={header.value}
                        onChange={(e) => updateHeader(index, "value", e.target.value)}
                        placeholder="Header value"
                        className="flex-1"
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => removeHeader(index)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              {(connectorConfig.protocol === "REST" || connectorConfig.protocol === "GraphQL") && (
                <div>
                  <Label htmlFor="requestBody">Request Body (JSON)</Label>
                  <Textarea
                    id="requestBody"
                    value={connectorConfig.requestBody}
                    onChange={(e) => setConnectorConfig({ ...connectorConfig, requestBody: e.target.value })}
                    placeholder={`{"query": "SELECT * FROM processes WHERE date > '2023-01-01'"}`}
                    rows={6}
                    className="mt-1 font-mono text-sm"
                  />
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="h-5 w-5" />
                Advanced Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="timeout">Timeout (seconds)</Label>
                  <Input
                    id="timeout"
                    type="number"
                    defaultValue="30"
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="retryAttempts">Retry Attempts</Label>
                  <Input
                    id="retryAttempts"
                    type="number"
                    defaultValue="3"
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <Label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Enable SSL/TLS
                </Label>
              </div>
              
              <div className="mt-2">
                <Label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Enable Rate Limiting
                </Label>
              </div>
              
              <div className="mt-2">
                <Label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  Enable Data Transformation
                </Label>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Preview & Actions Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Connector Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Status</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                    Draft
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Protocol</span>
                  <span className="text-sm font-medium">{connectorConfig.protocol}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Authentication</span>
                  <span className="text-sm font-medium">{connectorConfig.authentication}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Endpoints</span>
                  <span className="text-sm font-medium">1</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Last Modified</span>
                  <span className="text-sm font-medium">Just now</span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-border">
                <h4 className="font-medium mb-3">Actions</h4>
                <div className="space-y-3">
                  <Button 
                    className="w-full flex items-center gap-2"
                    onClick={handleTestConnection}
                  >
                    <Play className="h-4 w-4" />
                    Test Connection
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full flex items-center gap-2"
                    onClick={handleSaveConnector}
                  >
                    <Settings className="h-4 w-4" />
                    Save Configuration
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full flex items-center gap-2"
                    onClick={handleDeployConnector}
                  >
                    <Upload className="h-4 w-4" />
                    Deploy Connector
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Supported Protocols
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Globe className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-medium text-sm">REST/SOAP APIs</p>
                    <p className="text-xs text-muted-foreground">JSON/XML over HTTP</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Database className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-sm">Database Connections</p>
                    <p className="text-xs text-muted-foreground">MySQL, PostgreSQL, SQL Server</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Server className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="font-medium text-sm">File Transfers</p>
                    <p className="text-xs text-muted-foreground">FTP, SFTP, SCP</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Lock className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-medium text-sm">Secure Protocols</p>
                    <p className="text-xs text-muted-foreground">HTTPS, SSL/TLS</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileJson className="h-5 w-5" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Documentation</h4>
                  <p className="text-xs text-muted-foreground">
                    View our API documentation and integration guides
                  </p>
                  <Button variant="link" size="sm" className="p-0 h-auto mt-1">
                    View Documentation
                  </Button>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2">Support</h4>
                  <p className="text-xs text-muted-foreground">
                    Contact our integration specialists for assistance
                  </p>
                  <Button variant="link" size="sm" className="p-0 h-auto mt-1">
                    Contact Support
                  </Button>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2">Community</h4>
                  <p className="text-xs text-muted-foreground">
                    Join our developer community for tips and best practices
                  </p>
                  <Button variant="link" size="sm" className="p-0 h-auto mt-1">
                    Join Community
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CustomConnectorPage