




const API_BASE_URL = 'http://localhost:5001/api';

export interface ApplicationFormData {
  name: string;
  email: string;
  phone: string;
  institute?: string;
  marks?: string;
  collegeName?: string;
  subject: string;
  criteriaTitle: string;
}


export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

class ApiService {

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const token = localStorage.getItem('adminToken');
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || 'Request failed',
          error: data.error || 'Unknown error',
        };
      }

      return data;
    } catch (error) {
      console.error('API Request failed:', error);
      return {
        success: false,
        message: 'Network error. Please check your connection.',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }


  // Login admin user
  async login(loginData: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(loginData),
    });
  }

  // Logout admin user
  async logout(): Promise<ApiResponse> {
    const token = localStorage.getItem('adminToken');
    return this.request('/auth/logout', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Submit application form
  async submitApplication(formData: ApplicationFormData): Promise<ApiResponse> {
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      institute: formData.institute || null,
      marks: formData.marks || null,
      college_name: formData.collegeName || null,
      subject: formData.subject,
      criteria_title: formData.criteriaTitle,
    };

    return this.request('/applications', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Get applications (for admin panel)
  async getApplications(filters: {
    page?: number;
    limit?: number;
    status?: string;
    subject?: string;
    criteria_title?: string;
    email?: string;
    date_from?: string;
    date_to?: string;
  } = {}): Promise<ApiResponse> {
    const queryParams = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const queryString = queryParams.toString();
    const endpoint = `/applications${queryString ? `?${queryString}` : ''}`;

    return this.request(endpoint);
  }

  // Update application status (for admin)
  async updateApplicationStatus(
    id: string,
    status: string,
    notes?: string
  ): Promise<ApiResponse> {
    return this.request(`/applications/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, notes }),
    });
  }

  // Get application by ID (for admin)
  async getApplication(id: string): Promise<ApiResponse> {
    return this.request(`/applications/${id}`);
  }

  // Get dashboard statistics (for admin)
  async getDashboardStats(): Promise<ApiResponse> {
    return this.request('/applications/stats');
  }


  // Export applications (for admin)
  async exportApplications(filters: {
    status?: string;
    subject?: string;
    criteria_title?: string;
    email?: string;
    date_from?: string;
    date_to?: string;
  } = {}): Promise<ApiResponse> {
    const queryParams = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value.toString());
      }
    });

    const queryString = queryParams.toString();
    const endpoint = `/applications/export${queryString ? `?${queryString}` : ''}`;

    return this.request(endpoint);
  }

  // Admin Management APIs
  async getAllAdmins(): Promise<ApiResponse> {
    return this.request('/admin');
  }

  async getAdmin(id: string): Promise<ApiResponse> {
    return this.request(`/admin/${id}`);
  }

  async createAdmin(adminData: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }): Promise<ApiResponse> {
    return this.request('/admin', {
      method: 'POST',
      body: JSON.stringify(adminData),
    });
  }

  async updateAdmin(id: string, adminData: {
    name: string;
    email: string;
    role: string;
    is_active?: boolean;
  }): Promise<ApiResponse> {
    return this.request(`/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(adminData),
    });
  }

  async deleteAdmin(id: string): Promise<ApiResponse> {
    return this.request(`/admin/${id}`, {
      method: 'DELETE',
    });
  }

  async changeAdminPassword(id: string, password: string): Promise<ApiResponse> {
    return this.request(`/admin/${id}/password`, {
      method: 'PUT',
      body: JSON.stringify({ password }),
    });
  }
}

export const apiService = new ApiService();
