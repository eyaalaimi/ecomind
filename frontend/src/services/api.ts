// API Service Layer - Connected to Spring Boot backend

const BASE_URL = 'http://localhost:8080/api';

// Helper function to get auth token from localStorage
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to get auth headers
const getAuthHeaders = (): HeadersInit => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Helper function to handle API responses
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }
  // Handle empty responses (204 No Content)
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return {} as T;
  }
  return response.json();
};

// Auth API
export const authAPI = {
  signin: async (username: string, password: string) => {
    const response = await fetch(`${BASE_URL}/auth/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    return handleResponse(response);
  },

  signup: async (data: { username: string; email: string; password: string; role?: string }) => {
    const response = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};

// Products API
export const productsAPI = {
  getAll: async (filters?: { category?: string }) => {
    const params = new URLSearchParams();
    if (filters?.category) {
      params.append('category', filters.category);
    }
    const url = filters?.category 
      ? `${BASE_URL}/products/category/${filters.category}`
      : `${BASE_URL}/products`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getById: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  create: async (data: any) => {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  update: async (id: string | number, data: any) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  approve: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/products/${id}/approve`, {
      method: 'PUT',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  delete: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getMyProducts: async () => {
    const response = await fetch(`${BASE_URL}/products/seller/my-products`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Initiatives API
export const initiativesAPI = {
  getAll: async () => {
    const response = await fetch(`${BASE_URL}/initiatives`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getById: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/initiatives/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getParticipants: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/initiatives/${id}/participants`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  create: async (data: any) => {
    const response = await fetch(`${BASE_URL}/initiatives`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  update: async (id: string | number, data: any) => {
    const response = await fetch(`${BASE_URL}/initiatives/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  join: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/initiatives/${id}/join`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  delete: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/initiatives/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Forum/Posts API (backend uses /api/posts, not /api/forum/posts)
export const forumAPI = {
  getPosts: async (category?: string) => {
    // Note: Backend doesn't have category filter for posts, but we can filter client-side if needed
    const response = await fetch(`${BASE_URL}/posts`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    const posts = await handleResponse<any[]>(response);
    // Filter by category on client side if provided
    return category ? posts.filter((p: any) => p.category === category) : posts;
  },

  getPost: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getPostsByGroup: async (groupId: string | number) => {
    const response = await fetch(`${BASE_URL}/posts/group/${groupId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  createPost: async (data: any) => {
    const response = await fetch(`${BASE_URL}/posts`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  updatePost: async (id: string | number, data: any) => {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  likePost: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/posts/${id}/like`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  deletePost: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Articles API
export const articlesAPI = {
  getAll: async (category?: string) => {
    const url = category 
      ? `${BASE_URL}/articles/category/${category}`
      : `${BASE_URL}/articles`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getById: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/articles/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  create: async (data: any) => {
    const response = await fetch(`${BASE_URL}/articles`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  update: async (id: string | number, data: any) => {
    const response = await fetch(`${BASE_URL}/articles/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  delete: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/articles/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Users API
export const usersAPI = {
  getCurrentUser: async () => {
    const response = await fetch(`${BASE_URL}/users/me`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getUserById: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getAll: async () => {
    const response = await fetch(`${BASE_URL}/users`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  updateProfile: async (data: any) => {
    const response = await fetch(`${BASE_URL}/users/me`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  getStats: async () => {
    const response = await fetch(`${BASE_URL}/users/me/stats`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  delete: async (id: string | number) => {
    const response = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Specialists API
export const specialistsAPI = {
  getAll: async () => {
    const response = await fetch(`${BASE_URL}/users/specialists`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getById: async (id: string | number) => {
    return usersAPI.getUserById(id);
  },
};

// Messages/Chat API
export const messagesAPI = {
  getConversation: async (userId1: string | number, userId2: string | number) => {
    const response = await fetch(`${BASE_URL}/messages/conversation/${userId1}/${userId2}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getGroupMessages: async (groupId: string | number) => {
    const response = await fetch(`${BASE_URL}/messages/group/${groupId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Events API - Note: Backend doesn't have an events endpoint
// This would need to be implemented in the backend
export const eventsAPI = {
  getAll: async () => {
    // Placeholder - events endpoint needs to be implemented in backend
    console.warn('Events API not implemented in backend yet');
    return [];
  },

  getById: async (id: string | number) => {
    // Placeholder - events endpoint needs to be implemented in backend
    console.warn('Events API not implemented in backend yet');
    return null;
  },
};
