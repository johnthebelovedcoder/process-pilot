// Integration utilities to properly use API client functions

/**
 * Integration helper for user management APIs
 * This file bridges the gap between the API client functions and the frontend services
 */

import { registerUser, loginUser, getCurrentUser } from '../../api-client/user-management.js';
import { getAllProcesses, createProcess, getProcessById, updateProcess, deleteProcess } from '../../api-client/process-management.js';
import { discoverProcess, generateDocumentation, getOptimizationSuggestions, checkCompliance } from '../../api-client/process-discovery.js';
import { recordMetrics, getHistoricalMetrics, getPerformanceAnalysis, getBottlenecks, getPredictions, getComplianceAnalytics, getBenchmark } from '../../api-client/process-analytics.js';
import { triggerRPA, getProcessTemplates, produceEvent, consumeEvents } from '../../api-client/automation.js';
import { ingestEvent, uploadProcessData } from '../../api-client/data-ingestion.js';
import { getAnalyticsAlerts, getCommunicationPatterns, getSecurityThreats, getClusterStatus, getAgentStatus } from '../../api-client/monitoring.js';
import { getEnterpriseSystems, getExecutiveDashboard } from '../../api-client/enterprise.js';

// User Management Integration
export const userManagementIntegration = {
  // Register a new user
  registerUser: async (userData) => {
    try {
      const result = await registerUser(userData);
      return result;
    } catch (error) {
      console.error('User registration failed:', error);
      throw error;
    }
  },

  // Login to obtain access token
  loginUser: async (credentials) => {
    try {
      const token = await loginUser(credentials);
      return token;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  // Get current user information
  getCurrentUser: async (accessToken) => {
    try {
      const user = await getCurrentUser(accessToken);
      return user;
    } catch (error) {
      console.error('Failed to get current user:', error);
      throw error;
    }
  }
};

// Process Management Integration
export const processManagementIntegration = {
  // List all processes
  getAllProcesses: async (accessToken) => {
    try {
      const processes = await getAllProcesses(accessToken);
      return processes;
    } catch (error) {
      console.error('Failed to get processes:', error);
      throw error;
    }
  },

  // Create a new process
  createProcess: async (accessToken, processData) => {
    try {
      const process = await createProcess(processData, accessToken);
      return process;
    } catch (error) {
      console.error('Failed to create process:', error);
      throw error;
    }
  },

  // Get a specific process
  getProcessById: async (accessToken, processId) => {
    try {
      const process = await getProcessById(processId, accessToken);
      return process;
    } catch (error) {
      console.error('Failed to get process:', error);
      throw error;
    }
  },

  // Update a process
  updateProcess: async (accessToken, processId, processData) => {
    try {
      const process = await updateProcess(processId, processData, accessToken);
      return process;
    } catch (error) {
      console.error('Failed to update process:', error);
      throw error;
    }
  },

  // Delete a process
  deleteProcess: async (accessToken, processId) => {
    try {
      const result = await deleteProcess(processId, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to delete process:', error);
      throw error;
    }
  }
};

// Process Discovery & AI Features Integration
export const processDiscoveryIntegration = {
  // Create a new process with AI assistance
  discoverProcess: async (accessToken, processData) => {
    try {
      const result = await discoverProcess(processData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to discover process:', error);
      throw error;
    }
  },

  // Generate documentation using NLP
  generateDocumentation: async (accessToken, processId) => {
    try {
      const documentation = await generateDocumentation(processId, accessToken);
      return documentation;
    } catch (error) {
      console.error('Failed to generate documentation:', error);
      throw error;
    }
  },

  // Get optimization suggestions
  getOptimizationSuggestions: async (accessToken, processId) => {
    try {
      const suggestions = await getOptimizationSuggestions(processId, accessToken);
      return suggestions;
    } catch (error) {
      console.error('Failed to get optimization suggestions:', error);
      throw error;
    }
  },

  // Check compliance with regulations
  checkCompliance: async (accessToken, processId) => {
    try {
      const compliance = await checkCompliance(processId, accessToken);
      return compliance;
    } catch (error) {
      console.error('Failed to check compliance:', error);
      throw error;
    }
  }
};

// Process Metrics & Analytics Integration
export const processAnalyticsIntegration = {
  // Record process metrics
  recordMetrics: async (accessToken, metricsData) => {
    try {
      const result = await recordMetrics(metricsData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to record metrics:', error);
      throw error;
    }
  },

  // Get historical metrics
  getHistoricalMetrics: async (accessToken, processId) => {
    try {
      const metrics = await getHistoricalMetrics(processId, accessToken);
      return metrics;
    } catch (error) {
      console.error('Failed to get historical metrics:', error);
      throw error;
    }
  },

  // Performance analysis
  getPerformanceAnalysis: async (accessToken, processId) => {
    try {
      const analysis = await getPerformanceAnalysis(processId, accessToken);
      return analysis;
    } catch (error) {
      console.error('Failed to get performance analysis:', error);
      throw error;
    }
  },

  // Bottleneck detection
  getBottlenecks: async (accessToken, processId) => {
    try {
      const bottlenecks = await getBottlenecks(processId, accessToken);
      return bottlenecks;
    } catch (error) {
      console.error('Failed to detect bottlenecks:', error);
      throw error;
    }
  },

  // Process predictions
  getPredictions: async (accessToken, processId) => {
    try {
      const predictions = await getPredictions(processId, accessToken);
      return predictions;
    } catch (error) {
      console.error('Failed to get predictions:', error);
      throw error;
    }
  },

  // Compliance analytics
  getComplianceAnalytics: async (accessToken, processId) => {
    try {
      const analytics = await getComplianceAnalytics(processId, accessToken);
      return analytics;
    } catch (error) {
      console.error('Failed to get compliance analytics:', error);
      throw error;
    }
  },

  // Benchmark against standards
  getBenchmark: async (accessToken, processId) => {
    try {
      const benchmark = await getBenchmark(processId, accessToken);
      return benchmark;
    } catch (error) {
      console.error('Failed to get benchmark:', error);
      throw error;
    }
  }
};

// Automation & Integration Integration
export const automationIntegration = {
  // Trigger RPA workflows
  triggerRPA: async (accessToken, processId, rpaData) => {
    try {
      const result = await triggerRPA(processId, rpaData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to trigger RPA:', error);
      throw error;
    }
  },

  // Get process templates from marketplace
  getProcessTemplates: async (accessToken) => {
    try {
      const templates = await getProcessTemplates(accessToken);
      return templates;
    } catch (error) {
      console.error('Failed to get process templates:', error);
      throw error;
    }
  },

  // Produce Kafka events
  produceEvent: async (accessToken, eventData) => {
    try {
      const result = await produceEvent(eventData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to produce event:', error);
      throw error;
    }
  },

  // Consume Kafka events
  consumeEvents: async (accessToken) => {
    try {
      const events = await consumeEvents(accessToken);
      return events;
    } catch (error) {
      console.error('Failed to consume events:', error);
      throw error;
    }
  }
};

// Data Ingestion Integration
export const dataIngestionIntegration = {
  // Ingest raw process events
  ingestEvent: async (accessToken, eventData) => {
    try {
      const result = await ingestEvent(eventData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to ingest event:', error);
      throw error;
    }
  },

  // Upload process data in bulk
  uploadProcessData: async (accessToken, formData) => {
    try {
      const result = await uploadProcessData(formData, accessToken);
      return result;
    } catch (error) {
      console.error('Failed to upload process data:', error);
      throw error;
    }
  }
};

// Monitoring & Security Integration
export const monitoringIntegration = {
  // Get analytics alerts
  getAnalyticsAlerts: async (accessToken) => {
    try {
      const alerts = await getAnalyticsAlerts(accessToken);
      return alerts;
    } catch (error) {
      console.error('Failed to get analytics alerts:', error);
      throw error;
    }
  },

  // Analyze communication patterns
  getCommunicationPatterns: async (accessToken) => {
    try {
      const patterns = await getCommunicationPatterns(accessToken);
      return patterns;
    } catch (error) {
      console.error('Failed to get communication patterns:', error);
      throw error;
    }
  },

  // Get security threats
  getSecurityThreats: async (accessToken) => {
    try {
      const threats = await getSecurityThreats(accessToken);
      return threats;
    } catch (error) {
      console.error('Failed to get security threats:', error);
      throw error;
    }
  },

  // Get cluster status
  getClusterStatus: async (accessToken) => {
    try {
      const status = await getClusterStatus(accessToken);
      return status;
    } catch (error) {
      console.error('Failed to get cluster status:', error);
      throw error;
    }
  },

  // Monitor agent status
  getAgentStatus: async (accessToken) => {
    try {
      const status = await getAgentStatus(accessToken);
      return status;
    } catch (error) {
      console.error('Failed to get agent status:', error);
      throw error;
    }
  }
};

// Enterprise Systems Integration
export const enterpriseIntegration = {
  // List connected enterprise systems
  getEnterpriseSystems: async (accessToken) => {
    try {
      const systems = await getEnterpriseSystems(accessToken);
      return systems;
    } catch (error) {
      console.error('Failed to get enterprise systems:', error);
      throw error;
    }
  },

  // Get executive dashboard
  getExecutiveDashboard: async (accessToken) => {
    try {
      const dashboard = await getExecutiveDashboard(accessToken);
      return dashboard;
    } catch (error) {
      console.error('Failed to get executive dashboard:', error);
      throw error;
    }
  }
};