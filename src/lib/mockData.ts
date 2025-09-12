// Mock data for charts and components

// Process data for bar charts
export const processTrendData = [
  { month: "Jan 2023", processes: 120, efficiency: 85, errors: 12 },
  { month: "Feb 2023", processes: 135, efficiency: 87, errors: 10 },
  { month: "Mar 2023", processes: 142, efficiency: 89, errors: 8 },
  { month: "Apr 2023", processes: 158, efficiency: 91, errors: 6 },
  { month: "May 2023", processes: 165, efficiency: 92, errors: 5 },
  { month: "Jun 2023", processes: 178, efficiency: 93, errors: 4 },
  { month: "Jul 2023", processes: 185, efficiency: 94, errors: 3 },
  { month: "Aug 2023", processes: 192, efficiency: 94.2, errors: 2 }
]

// Efficiency data for line charts
export const efficiencyTrendData = [
  { date: "2023-08-01", efficiency: 89.2, volume: 1247 },
  { date: "2023-08-02", efficiency: 89.5, volume: 1256 },
  { date: "2023-08-03", efficiency: 89.8, volume: 1268 },
  { date: "2023-08-04", efficiency: 90.1, volume: 1272 },
  { date: "2023-08-05", efficiency: 90.3, volume: 1281 },
  { date: "2023-08-06", efficiency: 90.5, volume: 1293 },
  { date: "2023-08-07", efficiency: 90.8, volume: 1302 },
  { date: "2023-08-08", efficiency: 91.0, volume: 1315 },
  { date: "2023-08-09", efficiency: 91.2, volume: 1324 },
  { date: "2023-08-10", efficiency: 91.5, volume: 1337 },
  { date: "2023-08-11", efficiency: 91.7, volume: 1342 },
  { date: "2023-08-12", efficiency: 91.9, volume: 1356 },
  { date: "2023-08-13", efficiency: 92.1, volume: 1368 },
  { date: "2023-08-14", efficiency: 92.3, volume: 1372 },
  { date: "2023-08-15", efficiency: 92.5, volume: 1381 },
  { date: "2023-08-16", efficiency: 92.7, volume: 1393 },
  { date: "2023-08-17", efficiency: 92.9, volume: 1402 },
  { date: "2023-08-18", efficiency: 93.1, volume: 1415 },
  { date: "2023-08-19", efficiency: 93.3, volume: 1424 },
  { date: "2023-08-20", efficiency: 93.5, volume: 1437 },
  { date: "2023-08-21", efficiency: 93.7, volume: 1442 },
  { date: "2023-08-22", efficiency: 93.9, volume: 1456 },
  { date: "2023-08-23", efficiency: 94.0, volume: 1468 },
  { date: "2023-08-24", efficiency: 94.1, volume: 1472 },
  { date: "2023-08-25", efficiency: 94.2, volume: 1481 }
]

// Error data for charts
export const errorTrendData = [
  { day: "Mon", errors: 12, warnings: 24, info: 45 },
  { day: "Tue", errors: 8, warnings: 18, info: 32 },
  { day: "Wed", errors: 15, warnings: 28, info: 52 },
  { day: "Thu", errors: 6, warnings: 15, info: 28 },
  { day: "Fri", errors: 9, warnings: 22, info: 38 },
  { day: "Sat", errors: 3, warnings: 8, info: 15 },
  { day: "Sun", errors: 2, warnings: 5, info: 12 }
]

// Process distribution data
export const processDistributionData = [
  { name: "Finance", value: 25 },
  { name: "HR", value: 18 },
  { name: "IT", value: 22 },
  { name: "Sales", value: 15 },
  { name: "Operations", value: 20 }
]

// Efficiency distribution data
export const efficiencyDistributionData = [
  { name: "90-100%", value: 35 },
  { name: "80-89%", value: 42 },
  { name: "70-79%", value: 18 },
  { name: "<70%", value: 5 }
]

// User adoption data
export const userAdoptionData = [
  { month: "Jan 2023", adoption: 45, active: 120 },
  { month: "Feb 2023", adoption: 52, active: 135 },
  { month: "Mar 2023", adoption: 58, active: 142 },
  { month: "Apr 2023", adoption: 65, active: 158 },
  { month: "May 2023", adoption: 72, active: 165 },
  { month: "Jun 2023", adoption: 78, active: 178 },
  { month: "Jul 2023", adoption: 85, active: 185 },
  { month: "Aug 2023", adoption: 89, active: 192 }
]

// ROI data
export const roiData = [
  { quarter: "Q1 2023", roi: 25, savings: 1.2 },
  { quarter: "Q2 2023", roi: 32, savings: 1.8 },
  { quarter: "Q3 2023", roi: 38, savings: 2.4 },
  { quarter: "Q4 2023", roi: 42, savings: 2.8 }
]

// System performance data
export const systemPerformanceData = [
  { system: "API Server 1", cpu: 45, memory: 62, status: "healthy" },
  { system: "API Server 2", cpu: 38, memory: 55, status: "healthy" },
  { system: "Database Primary", cpu: 72, memory: 84, status: "warning" },
  { system: "Cache Server", cpu: 23, memory: 41, status: "healthy" }
]

// Feature usage data
export const featureUsageData = [
  { name: "Audio Recording", usage: 456, percentage: 89, trend: "+35%" },
  { name: "Document Import", usage: 387, percentage: 81, trend: "+42%" },
  { name: "Smart Coaching", usage: 298, percentage: 68, trend: "+28%" },
  { name: "Process Discovery", usage: 234, percentage: 56, trend: "+15%" },
  { name: "Duplicate Detection", usage: 123, percentage: 50, trend: "+67%" }
]

// Compliance framework data
export const complianceFrameworkData = [
  { name: "SOC 2", compliance: 94, status: "compliant" },
  { name: "SOX", compliance: 87, status: "at-risk" },
  { name: "GDPR", compliance: 98, status: "compliant" },
  { name: "ISO 27001", compliance: 91, status: "compliant" },
  { name: "HIPAA", compliance: 89, status: "at-risk" }
]

// Sales data
export const salesData = [
  { metric: "Pipeline Value", value: "$2.4M", change: "+18%", trend: "up" },
  { metric: "Deals in Progress", value: "24", change: "+5", trend: "up" },
  { metric: "Win Rate", value: "68%", change: "+12%", trend: "up" },
  { metric: "Avg. Deal Size", value: "$125K", change: "+$15K", trend: "up" }
]

// Customer success data
export const customerSuccessData = [
  { metric: "Customer Adoption", value: "87%", change: "+12%", trend: "up" },
  { metric: "Active Users", value: "2,847", change: "+245", trend: "up" },
  { metric: "Avg. Time to Value", value: "28 days", change: "-5 days", trend: "up" },
  { metric: "Customer Lifetime Value", value: "$42,500", change: "+$3,200", trend: "up" }
]