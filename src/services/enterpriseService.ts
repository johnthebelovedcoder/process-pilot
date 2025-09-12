// Enterprise Systems Service - Updated to use API client functions
import { apiCall } from './apiService';

// Dynamic wrapper for API client functions
class EnterpriseServiceWrapper {
  private async loadApiClient() {
    try {
      // Dynamic import of API client functions
      const apiClientModule = await import('../../../api-client/enterprise.js');
      return apiClientModule;
    } catch (error) {
      console.warn('Failed to load API client functions, falling back to apiCall helper:', error);
      return null;
    }
  }

  // List connected enterprise systems
  getEnterpriseSystems = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getEnterpriseSystems) {
        return await apiClient.getEnterpriseSystems(token);
      }
    } catch (error) {
      console.warn('API client getEnterpriseSystems failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/enterprise/systems', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Get executive dashboard
  getExecutiveDashboard = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getExecutiveDashboard) {
        return await apiClient.getExecutiveDashboard(token);
      }
    } catch (error) {
      console.warn('API client getExecutiveDashboard failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/analytics/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const enterpriseService = new EnterpriseServiceWrapper();