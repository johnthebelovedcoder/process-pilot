// Data Ingestion Service - Updated to use API client functions
import { apiCall } from './apiService';

// Dynamic wrapper for API client functions
class IngestionServiceWrapper {
  private async loadApiClient() {
    try {
      // Dynamic import of API client functions
      const apiClientModule = await import('../../../api-client/data-ingestion.js');
      return apiClientModule;
    } catch (error) {
      console.warn('Failed to load API client functions, falling back to apiCall helper:', error);
      return null;
    }
  }

  // Ingest raw process events
  ingestEvent = async (token: string, eventData: any) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.ingestEvent) {
        return await apiClient.ingestEvent(eventData, token);
      }
    } catch (error) {
      console.warn('API client ingestEvent failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/ingest/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });
  };

  // Upload process data in bulk
  uploadProcessData = async (token: string, formData: FormData) => {
    try {
      const apiClient = await this.loadApiClient();
      if (apiClient && apiClient.uploadProcessData) {
        return await apiClient.uploadProcessData(formData, token);
      }
    } catch (error) {
      console.warn('API client uploadProcessData failed, falling back to apiCall:', error);
    }
    
    // Fallback to existing implementation
    return apiCall('/upload-process-data', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });
  };
}

export const ingestionService = new IngestionServiceWrapper();