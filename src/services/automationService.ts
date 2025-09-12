// Automation & Integration Service - Updated to use API client functions
import { apiCall } from './apiService';

// Dynamic wrapper for API client functions
class AutomationServiceWrapper {
  private async loadApiClient() {
    try {
      // Dynamic import of API client functions
      const apiClientModule = await import('../../../api-client/automation.js');
      return apiClientModule;
    } catch (error) {
      console.warn('Failed to load API client functions, falling back to apiCall helper:', error);
      return null;
    }
  }

  // Trigger RPA workflows
  triggerRPA = async (token: string, processId: string, rpaData: any) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.triggerRPA) {
        return await apiClient.triggerRPA(processId, rpaData, token);
      }
    } catch (error) {
      console.warn('API client triggerRPA failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall(`/processes/${processId}/trigger-rpa`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(rpaData),
    });
  };

  // Get process templates from marketplace
  getProcessTemplates = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.getProcessTemplates) {
        return await apiClient.getProcessTemplates(token);
      }
    } catch (error) {
      console.warn('API client getProcessTemplates failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/process-templates', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Produce Kafka events
  produceEvent = async (token: string, eventData: any) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.produceEvent) {
        return await apiClient.produceEvent(eventData, token);
      }
    } catch (error) {
      console.warn('API client produceEvent failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/events/produce', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });
  };

  // Consume Kafka events
  consumeEvents = async (token: string) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.consumeEvents) {
        return await apiClient.consumeEvents(token);
      }
    } catch (error) {
      console.warn('API client consumeEvents failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/events/consume', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const automationService = new AutomationServiceWrapper();