"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  ChevronLeft,
  FileText,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  DollarSign,
  Target,
  Award,
  Save,
  Play,
  RotateCcw
} from "lucide-react"
import { BarChart } from "@/components/charts/BarChart"
import { PieChart as RechartsPieChart } from "@/components/charts/PieChart"
import { LineChart } from "@/components/charts/LineChart"

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  lastModified: string
  createdBy: string
  schedule?: string
  format: string[]
}

interface ReportConfiguration {
  name: string
  description: string
  templateId: string
  dateRange: {
    start: string
    end: string
  }
  schedule: {
    frequency: string
    dayOfWeek?: string
    dayOfMonth?: string
    time: string
  }
  recipients: string[]
  format: string
}

const NewReportPage = () => {
  const [step, setStep] = React.useState(1)
  const [reportConfig, setReportConfig] = React.useState<ReportConfiguration>({
    name: "",
    description: "",
    templateId: "",
    dateRange: {
      start: "2023-08-01",
      end: "2023-08-31"
    },
    schedule: {
      frequency: "once",
      time: "09:00"
    },
    recipients: [],
    format: "PDF"
  })
  const [newRecipient, setNewRecipient] = React.useState("")

  const reportTemplates: ReportTemplate[] = [
    {
      id: "1",
      name: "Process Performance Report",
      description: "Comprehensive analysis of process efficiency and bottlenecks",
      category: "Analytics",
      lastModified: "2023-08-20",
      createdBy: "Sarah Wilson",
      schedule: "Weekly",
      format: ["PDF", "Excel", "PowerPoint"]
    },
    {
      id: "2",
      name: "Compliance Audit Report",
      description: "Detailed compliance status across all frameworks",
      category: "Compliance",
      lastModified: "2023-08-18",
      createdBy: "John Doe",
      schedule: "Monthly",
      format: ["PDF", "Word"]
    },
    {
      id: "3",
      name: "Executive Dashboard Summary",
      description: "High-level KPIs and business impact metrics",
      category: "Executive",
      lastModified: "2023-08-05",
      createdBy: "Jennifer Park",
      schedule: "Weekly",
      format: ["PDF", "PowerPoint"]
    },
    {
      id: "4",
      name: "ROI & Business Impact Report",
      description: "Quantified business value and return on investment",
      category: "Executive",
      lastModified: "2023-08-10",
      createdBy: "Jennifer Park",
      schedule: "Monthly",
      format: ["PDF", "PowerPoint"]
    }
  ]

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleInputChange = (field: keyof ReportConfiguration, value: any) => {
    setReportConfig({
      ...reportConfig,
      [field]: value
    })
  }

  const handleDateRangeChange = (field: keyof ReportConfiguration['dateRange'], value: string) => {
    setReportConfig({
      ...reportConfig,
      dateRange: {
        ...reportConfig.dateRange,
        [field]: value
      }
    })
  }

  const handleScheduleChange = (field: keyof ReportConfiguration['schedule'], value: string) => {
    setReportConfig({
      ...reportConfig,
      schedule: {
        ...reportConfig.schedule,
        [field]: value
      }
    })
  }

  const addRecipient = () => {
    if (newRecipient && !reportConfig.recipients.includes(newRecipient)) {
      setReportConfig({
        ...reportConfig,
        recipients: [...reportConfig.recipients, newRecipient]
      })
      setNewRecipient("")
    }
  }

  const removeRecipient = (recipient: string) => {
    setReportConfig({
      ...reportConfig,
      recipients: reportConfig.recipients.filter(r => r !== recipient)
    })
  }

  const handleSubmit = () => {
    alert(`Creating new report: ${reportConfig.name}`)
    // In a real implementation, this would submit the form data to create the report
  }

  const previewData = [
    { date: "Jan 2023", value: 78 },
    { date: "Feb 2023", value: 81 },
    { date: "Mar 2023", value: 83 },
    { date: "Apr 2023", value: 85 },
    { date: "May 2023", value: 87 },
    { date: "Jun 2023", value: 88 },
    { date: "Jul 2023", value: 89 },
    { date: "Aug 2023", value: 91 }
  ]

  const previewDistribution = [
    { name: "Finance", value: 25 },
    { name: "HR", value: 18 },
    { name: "IT", value: 22 },
    { name: "Sales", value: 15 },
    { name: "Operations", value: 20 }
  ]

  return (
    <div className="container mx-auto py-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" onClick={() => window.history.back()}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Reports
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Create New Report</h1>
          <p className="text-muted-foreground mt-1">
            Configure and generate a new business process report
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex justify-between relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              1
            </div>
            <span className="text-sm mt-2">Select Template</span>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              2
            </div>
            <span className="text-sm mt-2">Configure Report</span>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              3
            </div>
            <span className="text-sm mt-2">Review & Generate</span>
          </div>
        </div>
      </div>

      {/* Step 1: Select Template */}
      {step === 1 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Select Report Template
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reportTemplates.map((template) => (
                <div 
                  key={template.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    reportConfig.templateId === template.id 
                      ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
                      : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleInputChange('templateId', template.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {template.description}
                      </p>
                    </div>
                    {reportConfig.templateId === template.id && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary-foreground"></div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {template.category}
                    </span>
                    {template.schedule && (
                      <span className="px-2 py-1 bg-muted text-xs rounded">
                        {template.schedule}
                      </span>
                    )}
                    {template.format.map((fmt, idx) => (
                      <span key={idx} className="px-2 py-1 bg-muted text-xs rounded">
                        {fmt}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Modified {template.lastModified}</span>
                    <span>by {template.createdBy}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between mt-6">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button onClick={handleNext} disabled={!reportConfig.templateId}>
                Next: Configure Report
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Configure Report */}
      {step === 2 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Configure Report Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <Label htmlFor="reportName">Report Name</Label>
                  <Input
                    id="reportName"
                    value={reportConfig.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter report name"
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="reportDescription">Description</Label>
                  <Textarea
                    id="reportDescription"
                    value={reportConfig.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe the purpose of this report"
                    className="mt-1"
                    rows={3}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={reportConfig.dateRange.start}
                      onChange={(e) => handleDateRangeChange('start', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={reportConfig.dateRange.end}
                      onChange={(e) => handleDateRangeChange('end', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Schedule</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
                    <select
                      value={reportConfig.schedule.frequency}
                      onChange={(e) => handleScheduleChange('frequency', e.target.value)}
                      className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                    >
                      <option value="once">Run Once</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                    
                    {reportConfig.schedule.frequency === 'weekly' && (
                      <select
                        value={reportConfig.schedule.dayOfWeek || ''}
                        onChange={(e) => handleScheduleChange('dayOfWeek', e.target.value)}
                        className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                      >
                        <option value="">Select Day</option>
                        <option value="monday">Monday</option>
                        <option value="tuesday">Tuesday</option>
                        <option value="wednesday">Wednesday</option>
                        <option value="thursday">Thursday</option>
                        <option value="friday">Friday</option>
                        <option value="saturday">Saturday</option>
                        <option value="sunday">Sunday</option>
                      </select>
                    )}
                    
                    {reportConfig.schedule.frequency === 'monthly' && (
                      <select
                        value={reportConfig.schedule.dayOfMonth || ''}
                        onChange={(e) => handleScheduleChange('dayOfMonth', e.target.value)}
                        className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                      >
                        <option value="">Select Day</option>
                        {[...Array(31)].map((_, i) => (
                          <option key={i} value={i + 1}>Day {i + 1}</option>
                        ))}
                      </select>
                    )}
                    
                    <Input
                      type="time"
                      value={reportConfig.schedule.time}
                      onChange={(e) => handleScheduleChange('time', e.target.value)}
                      className="px-3 py-2 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring bg-background text-foreground"
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Recipients</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      value={newRecipient}
                      onChange={(e) => setNewRecipient(e.target.value)}
                      placeholder="Enter email address"
                      className="flex-1"
                    />
                    <Button onClick={addRecipient} variant="outline">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {reportConfig.recipients.map((recipient, index) => (
                      <div key={index} className="flex items-center bg-muted px-3 py-1 rounded-full text-sm">
                        {recipient}
                        <button 
                          onClick={() => removeRecipient(recipient)}
                          className="ml-2 text-muted-foreground hover:text-foreground"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Label>Format</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {['PDF', 'Excel', 'PowerPoint', 'Word'].map((format) => (
                      <button
                        key={format}
                        className={`px-4 py-2 rounded-lg border text-sm ${
                          reportConfig.format === format
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border hover:bg-muted'
                        }`}
                        onClick={() => handleInputChange('format', format)}
                      >
                        {format}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Selected Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {reportTemplates.find(t => t.id === reportConfig.templateId) ? (
                      <>
                        <h4 className="font-medium">
                          {reportTemplates.find(t => t.id === reportConfig.templateId)?.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {reportTemplates.find(t => t.id === reportConfig.templateId)?.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-3">
                          <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                            {reportTemplates.find(t => t.id === reportConfig.templateId)?.category}
                          </span>
                          {reportTemplates.find(t => t.id === reportConfig.templateId)?.format.map((fmt, idx) => (
                            <span key={idx} className="px-2 py-1 bg-muted text-xs rounded">
                              {fmt}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-muted-foreground">No template selected</p>
                    )}
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 bg-muted/50 rounded flex items-center justify-center">
                      <BarChart3 className="h-8 w-8 text-muted-foreground" />
                      <span className="ml-2 text-muted-foreground">Report Preview</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handlePrevious}>
                Previous: Select Template
              </Button>
              <Button onClick={handleNext}>
                Next: Review & Generate
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Review & Generate */}
      {step === 3 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Review & Generate Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Report Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-medium">{reportConfig.name || 'Untitled Report'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Template</p>
                        <p className="font-medium">
                          {reportTemplates.find(t => t.id === reportConfig.templateId)?.name || 'Not selected'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date Range</p>
                        <p className="font-medium">
                          {reportConfig.dateRange.start} to {reportConfig.dateRange.end}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Format</p>
                        <p className="font-medium">{reportConfig.format}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Schedule</p>
                        <p className="font-medium capitalize">
                          {reportConfig.schedule.frequency} at {reportConfig.schedule.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Recipients</p>
                        <p className="font-medium">
                          {reportConfig.recipients.length > 0 
                            ? `${reportConfig.recipients.length} recipient(s)`
                            : 'None'}
                        </p>
                      </div>
                    </div>
                    {reportConfig.description && (
                      <div className="mt-4">
                        <p className="text-sm text-muted-foreground">Description</p>
                        <p className="mt-1">{reportConfig.description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Sample Data Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Process Efficiency Trend</h4>
                        <LineChart 
                          data={previewData}
                          dataKey="value"
                          xAxisKey="date"
                          height={200}
                          color="#3b82f6"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Process Distribution</h4>
                        <RechartsPieChart 
                          data={previewDistribution}
                          dataKey="value"
                          xAxisKey="name"
                          height={200}
                          colors={["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-blue-900">Business Impact Estimate</h3>
                      <p className="text-sm text-blue-800 mt-1">
                        Based on historical data, this report type typically identifies opportunities for:
                      </p>
                      <div className="grid grid-cols-3 gap-3 mt-3 text-sm">
                        <div>
                          <span className="text-blue-700 font-semibold">$45K</span>
                          <p className="text-blue-600">annual savings</p>
                        </div>
                        <div>
                          <span className="text-blue-700 font-semibold">18%</span>
                          <p className="text-blue-600">efficiency gain</p>
                        </div>
                        <div>
                          <span className="text-blue-700 font-semibold">72%</span>
                          <p className="text-blue-600">risk reduction</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Template</span>
                        <span className="text-sm font-medium">
                          {reportTemplates.find(t => t.id === reportConfig.templateId)?.name || 'Not selected'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Date Range</span>
                        <span className="text-sm font-medium">
                          {reportConfig.dateRange.start} to {reportConfig.dateRange.end}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Format</span>
                        <span className="text-sm font-medium">{reportConfig.format}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Schedule</span>
                        <span className="text-sm font-medium capitalize">
                          {reportConfig.schedule.frequency}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Recipients</span>
                        <span className="text-sm font-medium">
                          {reportConfig.recipients.length}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="mt-4">
                  <CardHeader>
                    <CardTitle>Action</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full flex items-center gap-2" onClick={handleSubmit}>
                      <Play className="h-4 w-4" />
                      Generate Report
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full flex items-center gap-2 mt-3"
                      onClick={() => setStep(2)}
                    >
                      <RotateCcw className="h-4 w-4" />
                      Edit Configuration
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handlePrevious}>
                Previous: Configure Report
              </Button>
              <Button onClick={handleSubmit} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Create Report
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default NewReportPage