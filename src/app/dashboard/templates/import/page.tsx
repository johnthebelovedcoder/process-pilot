"use client"

import * as React from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  ChevronLeft, 
  Upload, 
  FileText, 
  Download, 
  Play, 
  User, 
  Database, 
  Settings, 
  ArrowRight, 
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  BarChart3,
  PieChart,
  DollarSign,
  Package,
  ShoppingCart,
  UserCheck,
  Briefcase,
  Building,
  CreditCard,
  MoreHorizontal,
  RefreshCw,
  GitBranch,
  Code,
  Layers,
  Cpu,
  HardDrive,
  Globe,
  Lock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Info,
  FileCode,
  Terminal,
  Settings as SettingsIcon,
  Mic,
  Headphones,
  Trash2,
  Save,
  Eye
} from "lucide-react"

export default function ImportTemplatePage() {
  const navigate = useNavigate()
  
  // State for import
  const [fileName, setFileName] = React.useState("")
  const [fileContent, setFileContent] = React.useState("")
  const [isImporting, setIsImporting] = React.useState(false)
  const [importStatus, setImportStatus] = React.useState<"idle" | "importing" | "success" | "error">("idle")
  
  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      // In a real app, you would read the file content here
      setFileContent("Template content would be here...")
    }
  }
  
  // Handle importing the template
  const handleImportTemplate = () => {
    setIsImporting(true)
    setImportStatus("importing")
    
    // Simulate import process
    setTimeout(() => {
      setIsImporting(false)
      setImportStatus("success")
      
      // Redirect to the templates page after success
      setTimeout(() => {
        navigate('/dashboard/templates')
      }, 2000)
    }, 3000)
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Import Template</h1>
          <p className="text-muted-foreground mt-2">
            Import a process template from a file
          </p>
        </div>
        <Button variant="outline" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Templates
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Import Options */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-dashed border-border rounded-lg text-center cursor-pointer hover:bg-accent transition-colors">
                <Input 
                  type="file" 
                  className="hidden" 
                  id="file-upload"
                  onChange={handleFileSelect}
                />
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                  <p className="mt-2 font-medium">Upload File</p>
                  <p className="text-sm text-muted-foreground">
                    Drag & drop or click to select a file
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports JSON, XML, BPMN formats
                  </p>
                </Label>
              </div>
              
              <div className="p-4 border rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Globe className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Import from URL</p>
                    <p className="text-sm text-muted-foreground">
                      Import template from a public URL
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Database className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Import from Library</p>
                    <p className="text-sm text-muted-foreground">
                      Browse and import from template library
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Import Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Overwrite Existing</p>
                  <p className="text-sm text-muted-foreground">Replace if template exists</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    id="overwriteToggle" 
                    className="sr-only"
                  />
                  <label 
                    htmlFor="overwriteToggle" 
                    className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"
                  >
                    <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform"></div>
                  </label>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Validate Before Import</p>
                  <p className="text-sm text-muted-foreground">Check for errors first</p>
                </div>
                <div className="relative inline-block w-10 mr-2 align-middle select-none">
                  <input 
                    type="checkbox" 
                    id="validateToggle" 
                    defaultChecked
                    className="sr-only"
                  />
                  <label 
                    htmlFor="validateToggle" 
                    className="block h-6 w-10 rounded-full bg-gray-300 cursor-pointer"
                  >
                    <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition transform"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* File Preview and Import */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>File Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {fileName ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{fileName}</p>
                        <p className="text-sm text-muted-foreground">2.4 MB</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="border rounded-lg p-4 max-h-96 overflow-y-auto">
                    <pre className="text-sm">
                      {fileContent || "Loading file content..."}
                    </pre>
                  </div>
                  
                  <div className="flex justify-end gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => router.push('/dashboard/templates')}
                      disabled={isImporting}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleImportTemplate}
                      disabled={isImporting}
                    >
                      {isImporting ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Importing...
                        </>
                      ) : importStatus === "success" ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Imported
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4 mr-2" />
                          Import Template
                        </>
                      )}
                    </Button>
                  </div>
                  
                  {importStatus === "importing" && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />
                        <div>
                          <p className="font-medium text-blue-800">Importing template...</p>
                          <p className="text-sm text-blue-600">This may take a few moments</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {importStatus === "success" && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium text-green-800">Template imported successfully!</p>
                          <p className="text-sm text-green-600">Redirecting to templates page...</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-lg">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 font-medium">No file selected</p>
                  <p className="text-sm text-muted-foreground">
                    Select a file to preview and import
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}