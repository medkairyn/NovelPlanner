import { Novel } from '../types';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-7e8e08d2`;

console.log('API Configuration:', {
  projectId,
  API_BASE_URL,
  hasKey: !!publicAnonKey
});

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

export async function getAllNovels(): Promise<Novel[]> {
  try {
    console.log('Fetching all novels from:', `${API_BASE_URL}/novels`);
    const response = await fetch(`${API_BASE_URL}/novels`, { headers });
    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);
    
    if (!response.ok) {
      console.error('Error fetching novels:', data);
      return [];
    }
    
    return data.novels || [];
  } catch (error) {
    console.error('Error fetching novels:', error);
    console.error('Full error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      name: error instanceof Error ? error.name : 'Unknown',
      stack: error instanceof Error ? error.stack : 'No stack trace'
    });
    return [];
  }
}

export async function getNovel(id: string): Promise<Novel | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/novels/${id}`, { headers });
    const data = await response.json();
    
    if (!response.ok) {
      console.error('Error fetching novel:', data);
      return null;
    }
    
    return data.novel;
  } catch (error) {
    console.error('Error fetching novel:', error);
    return null;
  }
}

export async function createNovel(novelData: {
  title: string;
  genre: string;
  synopsis: string;
  coverImage?: string;
}): Promise<Novel | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/novels`, {
      method: 'POST',
      headers,
      body: JSON.stringify(novelData),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      console.error('Error creating novel:', data);
      return null;
    }
    
    return data.novel;
  } catch (error) {
    console.error('Error creating novel:', error);
    return null;
  }
}

export async function updateNovel(id: string, novel: Novel): Promise<Novel | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/novels/${id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(novel),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      console.error('Error updating novel:', data);
      return null;
    }
    
    return data.novel;
  } catch (error) {
    console.error('Error updating novel:', error);
    return null;
  }
}

export async function deleteNovel(id: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/novels/${id}`, {
      method: 'DELETE',
      headers,
    });
    
    if (!response.ok) {
      console.error('Error deleting novel');
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error deleting novel:', error);
    return false;
  }
}