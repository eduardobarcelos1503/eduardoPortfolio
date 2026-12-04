import axios from 'axios';

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  tags: string[];
  content: string;
  createdAt: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  techs: string[];
  type?: string;
  status: 'concluido' | 'em_andamento';
  image: string;
  background?: string;
  imageScale?: number;
  detailImageScale?: number;
  objectives?: string;
  features?: string[];
  repoUrl?: string;
  demoUrl?: string;
}

class ApiService {
  private baseUrl = '';

  async listPosts(): Promise<Post[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/data/posts.json`);
      return response.data;
    } catch (error) {
      console.error('Error fetching posts:', error);
      return [];
    }
  }

  async getPostBySlug(slug: string): Promise<Post | null> {
    try {
      const posts = await this.listPosts();
      return posts.find(post => post.slug === slug) || null;
    } catch (error) {
      console.error('Error fetching post by slug:', error);
      return null;
    }
  }

  async listProjects(): Promise<Project[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/data/projects.json`);
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    try {
      const projects = await this.listProjects();
      return projects.find(project => project.slug === slug) || null;
    } catch (error) {
      console.error('Error fetching project by slug:', error);
      return null;
    }
  }

  async getPostContent(contentPath: string): Promise<string> {
    try {
      const response = await axios.get(`${this.baseUrl}${contentPath}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching post content:', error);
      return 'Conteúdo não encontrado.';
    }
  }
}

export const apiService = new ApiService();

