import axios from 'axios';

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add access token to requests
    const accessToken = localStorage.getItem('access_token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // Add correlation ID for request tracking
    const correlationId = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    config.headers['X-Correlation-ID'] = correlationId;

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, {
        correlationId,
        data: config.data,
      });
    }

    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data,
      });
    }

    return response;
  },
  (error) => {
    // Handle errors
    const correlationId = error.config?.headers?.['X-Correlation-ID'];

    if (error.response) {
      // Server responded with error status
      console.error('[API Error]', {
        correlationId,
        status: error.response.status,
        message: error.response.data?.message || error.response.data?.detail || 'Request failed',
        url: error.config?.url,
      });

      // Handle specific error codes
      if (error.response.status === 401) {
        // Unauthorized - clear session
        localStorage.removeItem('session_id');
        localStorage.removeItem('candidate_id');
        localStorage.removeItem('access_token');
        window.location.href = '/';
      } else if (error.response.status === 429) {
        // Rate limited
        console.warn('[API] Rate limit exceeded');
      }
    } else if (error.request) {
      // Request made but no response
      console.error('[API Error] No response received', {
        correlationId,
        url: error.config?.url,
      });
    } else {
      // Error setting up request
      console.error('[API Error] Request setup failed', {
        correlationId,
        message: error.message,
      });
    }

    return Promise.reject(error);
  }
);

// Helper functions for common API calls
export const apiHelpers = {
  // Resume upload
  uploadResume: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/api/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  // Coding assessment
  submitCoding: async (data: {
    session_id: string;
    difficulty: string;
    problem_id: string;
    language: string;
    code: string;
    time_taken_seconds: number;
  }) => {
    // Extract difficulty for URL, send rest in body
    const { difficulty, ...bodyData } = data;
    const response = await api.post(`/api/assessment/coding/${difficulty}`, bodyData);
    return response.data;
  },

  // Get coding status
  getCodingStatus: async () => {
    const response = await api.get('/api/assessment/coding/status');
    return response.data;
  },

  // Rapid-fire assessment
  getRapidFireQuestions: async () => {
    const response = await api.get('/api/assessment/rapid-fire/questions');
    return response.data;
  },

  submitRapidFire: async (data: {
    session_id: string;
    answers: Array<{
      question_id: string;
      answer: string;
      time_taken_seconds: number;
    }>;
  }) => {
    const response = await api.post('/api/assessment/rapid-fire', data);
    return response.data;
  },

  // Behavioral assessment
  submitBehavioral: async (data: {
    session_id: string;
    responses: Array<{
      scenario_id: string;
      dimension: string;
      response: string;
      time_taken_seconds: number;
    }>;
  }) => {
    const response = await api.post('/api/assessment/behavioral', data);
    return response.data;
  },

  // Assessment status
  getAssessmentStatus: async (taskId: string) => {
    const response = await api.get(`/api/assessment/status/${taskId}`);
    return response.data;
  },

  // HR Dashboard
  getCandidates: async (params: {
    filter?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get('/api/dashboard/hr/candidates', { params });
    return response.data;
  },

  getCandidateDetail: async (candidateId: string) => {
    const response = await api.get(`/api/dashboard/hr/candidate/${candidateId}`);
    return response.data;
  },

  // Candidate Dashboard
  getCandidateFeedback: async (candidateId: string) => {
    const response = await api.get(`/api/dashboard/candidate/${candidateId}`);
    return response.data;
  },
};

export default api;
