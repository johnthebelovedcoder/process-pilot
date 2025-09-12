// Process Management Service
import { apiCall } from './apiService';

class ProcessService {
  // List all processes
  getAllProcesses = async (token: string) => {
    return apiCall('/processes', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Create a new process
  createProcess = async (token: string, processData: any) => {
    return apiCall('/processes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  };

  // Get a specific process
  getProcessById = async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };

  // Update a process
  updateProcess = async (token: string, processId: string, processData: any) => {
    return apiCall(`/processes/${processId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  };

  // Delete a process
  deleteProcess = async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  };
}

export const processService = new ProcessService();
