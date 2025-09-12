// Process Discovery & AI Features Service
import { apiCall } from './apiService';

class DiscoveryService {
  // Create a new process with AI assistance
  discoverProcess = async (token: string, processData: any) => {
    return apiCall('/discover/process', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  };

  // Generate documentation using NLP
  generateDocumentation = async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/documentation`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Get optimization suggestions
  getOptimizationSuggestions = async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/optimization-suggestions`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Check compliance with regulations
  checkCompliance = async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/compliance-check`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const discoveryService = new DiscoveryService();
