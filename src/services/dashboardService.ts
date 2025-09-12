// Dashboard service to fetch real data
import { 
  processService, 
  discoveryService, 
  analyticsService, 
  automationService, 
  monitoringService, 
  enterpriseService 
} from '@/services'

export const dashboardService = {
  // Fetch all dashboard data
  fetchDashboardData: async (token: string) => {
    try {
      // Fetch processes
      const processes = await processService.getAllProcesses(token)
      
      // Fetch enterprise systems
      const enterpriseSystems = await enterpriseService.getEnterpriseSystems(token)
      
      // Fetch analytics alerts
      const alerts = await monitoringService.getAnalyticsAlerts(token)
      
      // Fetch communication patterns
      const patterns = await monitoringService.getCommunicationPatterns(token)
      
      // Fetch security threats
      const threats = await monitoringService.getSecurityThreats(token)
      
      // Fetch cluster status
      const clusterStatus = await monitoringService.getClusterStatus(token)
      
      // Fetch agent status
      const agentStatus = await monitoringService.getAgentStatus(token)
      
      // Fetch executive dashboard
      const executiveDashboard = await enterpriseService.getExecutiveDashboard(token)
      
      return {
        processes,
        enterpriseSystems,
        alerts,
        patterns,
        threats,
        clusterStatus,
        agentStatus,
        executiveDashboard
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      throw error
    }
  },
  
  // Fetch process details
  fetchProcessDetails: async (token: string, processId: string) => {
    try {
      // Fetch process details
      const process = await processService.getProcessById(token, processId)
      
      // Fetch historical metrics
      const metrics = await analyticsService.getHistoricalMetrics(token, processId)
      
      // Fetch performance analysis
      const performance = await analyticsService.getPerformanceAnalysis(token, processId)
      
      // Fetch bottlenecks
      const bottlenecks = await analyticsService.getBottlenecks(token, processId)
      
      // Fetch predictions
      const predictions = await analyticsService.getPredictions(token, processId)
      
      // Fetch compliance analytics
      const compliance = await analyticsService.getComplianceAnalytics(token, processId)
      
      // Fetch benchmark
      const benchmark = await analyticsService.getBenchmark(token, processId)
      
      // Fetch optimization suggestions
      const suggestions = await discoveryService.getOptimizationSuggestions(token, processId)
      
      // Fetch documentation
      const documentation = await discoveryService.generateDocumentation(token, processId)
      
      // Fetch compliance check
      const complianceCheck = await discoveryService.checkCompliance(token, processId)
      
      return {
        process,
        metrics,
        performance,
        bottlenecks,
        predictions,
        compliance,
        benchmark,
        suggestions,
        documentation,
        complianceCheck
      }
    } catch (error) {
      console.error('Error fetching process details:', error)
      throw error
    }
  }
}