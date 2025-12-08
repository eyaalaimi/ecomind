// API Service Layer - Ready to connect to Spring Boot backend
// Replace BASE_URL with your actual Spring Boot API URL

const BASE_URL = 'http://localhost:8080/api';

// Mock data for demo purposes
export const mockData = {
  users: [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'USER', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', greenPoints: 150, bio: 'Environmental enthusiast' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'SPECIALIST', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', greenPoints: 200, bio: 'Licensed psychologist' },
  ],
  products: [
    { id: '1', name: 'Bamboo Water Bottle', price: 24.99, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', description: 'Eco-friendly bamboo water bottle', sellerId: '1', category: 'Drinkware', status: 'APPROVED', rating: 4.5, reviews: 23 },
    { id: '2', name: 'Organic Cotton Tote Bag', price: 15.99, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800', description: 'Sustainable shopping bag', sellerId: '1', category: 'Bags', status: 'APPROVED', rating: 4.8, reviews: 45 },
  ],
  initiatives: [
    { id: '1', title: 'Beach Cleanup Drive', description: 'Join us for monthly beach cleanup', location: 'Santa Monica Beach', participants: 45, maxParticipants: 100, date: '2025-12-15', image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800', organizer: 'Ocean Warriors', greenPoints: 50 },
    { id: '2', title: 'Urban Garden Project', description: 'Create green spaces in the city', location: 'Downtown LA', participants: 67, maxParticipants: 80, date: '2025-12-20', image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800', organizer: 'Green City', greenPoints: 75 },
  ],
  events: [
    { id: '1', title: 'Mental Health Workshop', description: 'Learn stress management techniques', date: '2025-12-10', time: '14:00', location: 'Community Center', attendees: 34, maxAttendees: 50, image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=800' },
  ],
  articles: [
    { id: '1', title: 'Understanding Anxiety', content: 'A comprehensive guide...', category: 'Mental Health', author: 'Dr. Smith', date: '2025-11-20', image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800', excerpt: 'Learn about anxiety and coping strategies' },
    { id: '2', title: 'Sustainable Living Tips', content: 'How to reduce your carbon footprint...', category: 'Ecology', author: 'Jane Doe', date: '2025-11-25', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800', excerpt: 'Simple ways to live more sustainably' },
  ],
  specialists: [
    { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Clinical Psychologist', experience: '10 years', rating: 4.9, reviews: 156, availability: 'Available', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', bio: 'Specializing in anxiety and depression' },
    { id: '2', name: 'Michael Brown', specialty: 'Life Coach', experience: '7 years', rating: 4.7, reviews: 89, availability: 'Available', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', bio: 'Helping people achieve their goals' },
  ],
  forumPosts: [
    { id: '1', title: 'Managing Daily Stress', content: 'What are your best stress management techniques?', author: 'John Doe', authorId: '1', category: 'Mental Health', likes: 24, comments: 12, createdAt: '2025-11-28', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400' },
    { id: '2', title: 'Zero Waste Living', content: 'Sharing my journey to zero waste lifestyle', author: 'Jane Smith', authorId: '2', category: 'Ecology', likes: 45, comments: 23, createdAt: '2025-11-27', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  ],
};

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    await delay(500);
    // Replace with actual API call: return axios.post(`${BASE_URL}/auth/login`, { email, password });
    return { user: mockData.users[0], token: 'mock-jwt-token' };
  },
  register: async (data: any) => {
    await delay(500);
    // Replace with actual API call: return axios.post(`${BASE_URL}/auth/register`, data);
    return { user: { ...data, id: Date.now().toString(), greenPoints: 0 }, token: 'mock-jwt-token' };
  },
};

// Products API
export const productsAPI = {
  getAll: async (filters?: any) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/products`, { params: filters });
    return mockData.products;
  },
  getById: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/products/${id}`);
    return mockData.products.find(p => p.id === id);
  },
  create: async (data: any) => {
    await delay(500);
    // Replace with: return axios.post(`${BASE_URL}/products`, data);
    return { id: Date.now().toString(), ...data, status: 'PENDING' };
  },
};

// Initiatives API
export const initiativesAPI = {
  getAll: async () => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/initiatives`);
    return mockData.initiatives;
  },
  getById: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/initiatives/${id}`);
    return mockData.initiatives.find(i => i.id === id);
  },
  join: async (id: string) => {
    await delay(500);
    // Replace with: return axios.post(`${BASE_URL}/initiatives/${id}/join`);
    return { success: true };
  },
};

// Forum API
export const forumAPI = {
  getPosts: async (category?: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/forum/posts`, { params: { category } });
    return category ? mockData.forumPosts.filter(p => p.category === category) : mockData.forumPosts;
  },
  getPost: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/forum/posts/${id}`);
    return mockData.forumPosts.find(p => p.id === id);
  },
  createPost: async (data: any) => {
    await delay(500);
    // Replace with: return axios.post(`${BASE_URL}/forum/posts`, data);
    return { id: Date.now().toString(), ...data, likes: 0, comments: 0 };
  },
};

// Specialists API
export const specialistsAPI = {
  getAll: async () => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/specialists`);
    return mockData.specialists;
  },
  getById: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/specialists/${id}`);
    return mockData.specialists.find(s => s.id === id);
  },
};

// Articles API
export const articlesAPI = {
  getAll: async (category?: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/articles`, { params: { category } });
    return category ? mockData.articles.filter(a => a.category === category) : mockData.articles;
  },
  getById: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/articles/${id}`);
    return mockData.articles.find(a => a.id === id);
  },
};

// Events API
export const eventsAPI = {
  getAll: async () => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/events`);
    return mockData.events;
  },
  getById: async (id: string) => {
    await delay(300);
    // Replace with: return axios.get(`${BASE_URL}/events/${id}`);
    return mockData.events.find(e => e.id === id);
  },
};
