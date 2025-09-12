// Comprehensive API Integration Service
// This service consolidates all API integrations into a single interface

import {
  userManagementIntegration,
  processManagementIntegration,
  processDiscoveryIntegration,
  processAnalyticsIntegration,
  automationIntegration,
  dataIngestionIntegration,
  monitoringIntegration,
  enterpriseIntegration
} from './api-integration.js';

/**
 * Comprehensive API Integration Service
 * Provides a unified interface for all API functions
 */
class ApiIntegrationService {
  // User Management Functions
  async registerUser(userData) {
    return userManagementIntegration.registerUser(userData);
  }

  async loginUser(credentials) {
    return userManagementIntegration.loginUser(credentials);
  }

  async getCurrentUser(accessToken) {
    return userManagementIntegration.getCurrentUser(accessToken);
  }

  // Process Management Functions
  async getAllProcesses(accessToken) {
    return processManagementIntegration.getAllProcesses(accessToken);
  }

  async createProcess(accessToken, processData) {
    return processManagementIntegration.createProcess(accessToken, processData);
  }

  async getProcessById(accessToken, processId) {
    return processManagementIntegration.getProcessById(accessToken, processId);
  }

  async updateProcess(accessToken, processId, processData) {
    return processManagementIntegration.updateProcess(accessToken, processId, processData);
  }

  async deleteProcess(accessToken, processId) {
    return processManagementIntegration.deleteProcess(accessToken, processId);
  }

  // Process Discovery & AI Features
  async discoverProcess(accessToken, processData) {
    return processDiscoveryIntegration.discoverProcess(accessToken, processData);
  }

  async generateDocumentation(accessToken, processId) {
    return processDiscoveryIntegration.generateDocumentation(accessToken, processId);
  }

  async getOptimizationSuggestions(accessToken, processId) {
    return processDiscoveryIntegration.getOptimizationSuggestions(accessToken, processId);
  }

  async checkCompliance(accessToken, processId) {
    return processDiscoveryIntegration.checkCompliance(accessToken, processId);
  }

  // Process Metrics & Analytics
  async recordMetrics(accessToken, metricsData) {
    return processAnalyticsIntegration.recordMetrics(accessToken, metricsData);
  }

  async getHistoricalMetrics(accessToken, processId) {
    return processAnalyticsIntegration.getHistoricalMetrics(accessToken, processId);
  }

  async getPerformanceAnalysis(accessToken, processId) {
    return processAnalyticsIntegration.getPerformanceAnalysis(accessToken, processId);
  }

  async getBottlenecks(accessToken, processId) {
    return processAnalyticsIntegration.getBottlenecks(accessToken, processId);
  }

  async getPredictions(accessToken, processId) {
    return processAnalyticsIntegration.getPredictions(accessToken, processId);
  }

  async getComplianceAnalytics(accessToken, processId) {
    return processAnalyticsIntegration.getComplianceAnalytics(accessToken, processId);
  }

  async getBenchmark(accessToken, processId) {
    return processAnalyticsIntegration.getBenchmark(accessToken, processId);
  }

  // Automation & Integration
  async triggerRPA(accessToken, processId, rpaData) {
    return automationIntegration.triggerRPA(accessToken, processId, rpaData);
  }

  async getProcessTemplates(accessToken) {
    return automationIntegration.getProcessTemplates(accessToken);
  }

  async produceEvent(accessToken, eventData) {
    return automationIntegration.produceEvent(accessToken, eventData);
  }

  async consumeEvents(accessToken) {
    return automationIntegration.consumeEvents(accessToken);
  }

  // Data Ingestion
  async ingestEvent(accessToken, eventData) {
    return dataIngestionIntegration.ingestEvent(accessToken, eventData);
  }

  async uploadProcessData(accessToken, formData) {
    return dataIngestionIntegration.uploadProcessData(accessToken, formData);
  }

  // Monitoring & Security
  async getAnalyticsAlerts(accessToken) {
    return monitoringIntegration.getAnalyticsAlerts(accessToken);
  }

  async getCommunicationPatterns(accessToken) {
    return monitoringIntegration.getCommunicationPatterns(accessToken);
  }

  async getSecurityThreats(accessToken) {
    return monitoringIntegration.getSecurityThreats(accessToken);
  }

  async getClusterStatus(accessToken) {
    return monitoringIntegration.getClusterStatus(accessToken);
  }

  async getAgentStatus(accessToken) {
    return monitoringIntegration.getAgentStatus(accessToken);
  }

  // Enterprise Systems
  async getEnterpriseSystems(accessToken) {
    return enterpriseIntegration.getEnterpriseSystems(accessToken);
  }

  async getExecutiveDashboard(accessToken) {
    return enterpriseIntegration.getExecutiveDashboard(accessToken);
  }
}

// Export singleton instance
export const apiIntegrationService = new ApiIntegrationService();

// Export individual integration modules for direct access if needed
export {
  userManagementIntegration,
  processManagementIntegration,
  processDiscoveryIntegration,
  processAnalyticsIntegration,
  automationIntegration,
  dataIngestionIntegration,
  monitoringIntegration,
  enterpriseIntegration
};