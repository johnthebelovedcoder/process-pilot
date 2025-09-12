// Monitoring & Security Service - Updated to use API client functions
import { apiCall } from './apiService';

// Dynamic wrapper for API client functions
class MonitoringServiceWrapper {
  private async loadApiClient() {
    try {
      // Dynamic import of API client functions
      const apiClientModule = await import('../../../api-client/monitoring.js');
      return apiClientModule;
    } catch (error) {
      console.warn('Failed to load API client functions, falling back to apiCall helper:', error);
      return null;
    }
  }

  // Get analytics alerts
  getAnalyticsAlerts = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getAnalyticsAlerts) {
        return await apiClient.getAnalyticsAlerts(token);
      }
    } catch (error) {
      console.warn('API client getAnalyticsAlerts failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/analytics/alerts', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Analyze communication patterns
  getCommunicationPatterns = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getCommunicationPatterns) {
        return await apiClient.getCommunicationPatterns(token);
      }
    } catch (error) {
      console.warn('API client getCommunicationPatterns failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/communication/patterns', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Get security threats
  getSecurityThreats = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getSecurityThreats) {
        return await apiClient.getSecurityThreats(token);
      }
    } catch (error) {
      console.warn('API client getSecurityThreats failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/security/threats', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Get cluster status
  getClusterStatus = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getClusterStatus) {
        return await apiClient.getClusterStatus(token);
      }
    } catch (error) {
      console.warn('API client getClusterStatus failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/ha/cluster-status', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Monitor agent status
  getAgentStatus = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getAgentStatus) {
        return await apiClient.getAgentStatus(token);
      }
    } catch (error) {
      console.warn('API client getAgentStatus failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/agents/status', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const monitoringService = new MonitoringServiceWrapper();