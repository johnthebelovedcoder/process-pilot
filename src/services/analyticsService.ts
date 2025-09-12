// Process Metrics & Analytics Service - Updated to use API client functions
import { apiCall } from './apiService';
import * as apiClient from '../../../api-client/process-analytics.js';

// Wrapper for API client functions
class AnalyticsServiceWrapper {

  // Record process metrics
  recordMetrics = async (token: string, metricsData: any) => {
    try {
      if (apiClient.recordMetrics) {
        return await apiClient.recordMetrics(metricsData, token);
      }
    } catch (error) {
      console.warn('API client recordMetrics failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/metrics/record', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(metricsData),
    });
  };

  // Get historical metrics
  getHistoricalMetrics = async (token: string, processId: string) => {
    try {
      if (apiClient.getHistoricalMetrics) {
        return await apiClient.getHistoricalMetrics(processId, token);
      }
      } catch (error) {
      console.warn('API client getHistoricalMetrics failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/processes/${processId}/metrics`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Performance analysis
  getPerformanceAnalysis = async (token: string, processId: string) => {
    try {
      if (apiClient.getPerformanceAnalysis) {
        return await apiClient.getPerformanceAnalysis(processId, token);
      }
    } catch (error) {
      console.warn('API client getPerformanceAnalysis failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/analytics/performance/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Bottleneck detection
  getBottlenecks = async (token: string, processId: string) => {
    try {
      if (apiClient.getBottlenecks) {
        return await apiClient.getBottlenecks(processId, token);
      }
    } catch (error) {
      console.warn('API client getBottlenecks failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/analytics/bottlenecks/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Process predictions
  getPredictions = async (token: string, processId: string) => {
    try {
      if (apiClient.getPredictions) {
        return await apiClient.getPredictions(processId, token);
      }
    } catch (error) {
      console.warn('API client getPredictions failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/analytics/predict/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Compliance analytics
  getComplianceAnalytics = async (token: string, processId: string) => {
    try {
      if (apiClient.getComplianceAnalytics) {
        return await apiClient.getComplianceAnalytics(processId, token);
      }
    } catch (error) {
      console.warn('API client getComplianceAnalytics failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/analytics/compliance/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Benchmark against standards
  getBenchmark = async (token: string, processId: string) => {
    try {
      if (apiClient.getBenchmark) {
        return await apiClient.getBenchmark(processId, token);
      }
    } catch (error) {
      console.warn('API client getBenchmark failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/analytics/benchmark/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const analyticsService = new AnalyticsServiceWrapper();