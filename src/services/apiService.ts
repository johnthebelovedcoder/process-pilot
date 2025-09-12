// API service for ProcessPilot backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Helper function for API calls
export async function apiCall(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API call failed: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

// Process Management APIs
export const processApi = {
  // List all processes
  getAllProcesses: async (token: string) => {
    return apiCall('/processes', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Create a new process
  createProcess: async (token: string, processData: any) => {
    return apiCall('/processes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  },

  // Get a specific process
  getProcessById: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Update a process
  updateProcess: async (token: string, processId: string, processData: any) => {
    return apiCall(`/processes/${processId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  },

  // Delete a process
  deleteProcess: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

// Process Discovery & AI Features APIs
export const discoveryApi = {
  // Create a new process with AI assistance
  discoverProcess: async (token: string, processData: any) => {
    return apiCall('/discover/process', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(processData),
    });
  },

  // Generate documentation using NLP
  generateDocumentation: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/documentation`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Get optimization suggestions
  getOptimizationSuggestions: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/optimization-suggestions`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Check compliance with regulations
  checkCompliance: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/compliance-check`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

// Process Metrics & Analytics APIs
export const analyticsApi = {
  // Record process metrics
  recordMetrics: async (token: string, metricsData: any) => {
    return apiCall('/metrics/record', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(metricsData),
    });
  },

  // Get historical metrics
  getHistoricalMetrics: async (token: string, processId: string) => {
    return apiCall(`/processes/${processId}/metrics`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Performance analysis
  getPerformanceAnalysis: async (token: string, processId: string) => {
    return apiCall(`/analytics/performance/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Bottleneck detection
  getBottlenecks: async (token: string, processId: string) => {
    return apiCall(`/analytics/bottlenecks/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Process predictions
  getPredictions: async (token: string, processId: string) => {
    return apiCall(`/analytics/predict/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Compliance analytics
  getComplianceAnalytics: async (token: string, processId: string) => {
    return apiCall(`/analytics/compliance/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Benchmark against standards
  getBenchmark: async (token: string, processId: string) => {
    return apiCall(`/analytics/benchmark/${processId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

// Automation & Integration APIs
export const automationApi = {
  // Trigger RPA workflows
  triggerRPA: async (token: string, processId: string, rpaData: any) => {
    return apiCall(`/processes/${processId}/trigger-rpa`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(rpaData),
    });
  },

  // Get process templates from marketplace
  getProcessTemplates: async (token: string) => {
    return apiCall('/process-templates', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Produce Kafka events
  produceEvent: async (token: string, eventData: any) => {
    return apiCall('/events/produce', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });
  },

  // Consume Kafka events
  consumeEvents: async (token: string) => {
    return apiCall('/events/consume', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

// Data Ingestion APIs
export const ingestionApi = {
  // Ingest raw process events
  ingestEvent: async (token: string, eventData: any) => {
    return apiCall('/ingest/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });
  },

  // Upload process data in bulk
  uploadProcessData: async (token: string, formData: FormData) => {
    return apiCall('/upload-process-data', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });
  },
};

// Monitoring & Security APIs
export const monitoringApi = {
  // Get analytics alerts
  getAnalyticsAlerts: async (token: string) => {
    return apiCall('/analytics/alerts', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Analyze communication patterns
  getCommunicationPatterns: async (token: string) => {
    return apiCall('/communication/patterns', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Get security threats
  getSecurityThreats: async (token: string) => {
    return apiCall('/security/threats', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Get cluster status
  getClusterStatus: async (token: string) => {
    return apiCall('/ha/cluster-status', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Monitor agent status
  getAgentStatus: async (token: string) => {
    return apiCall('/agents/status', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

// Enterprise Systems APIs
export const enterpriseApi = {
  // List connected enterprise systems
  getEnterpriseSystems: async (token: string) => {
    return apiCall('/enterprise/systems', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Get executive dashboard
  getExecutiveDashboard: async (token: string) => {
    return apiCall('/analytics/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};