import axios from 'axios';
import { Section } from '@/types/section';

const API_URL = 'http://localhost:3001';

export const generateSections = async (idea: string): Promise<Section[]> => {
  try {
    const response = await axios.post<Section[]>(`${API_URL}/sections/generate`, {
      idea,
    });
    return response.data;
  } catch (error) {
    console.error('Error generating sections:', error);
    throw new Error('Failed to generate sections');
  }
};

export const getSections = async (): Promise<Section[]> => {
  try {
    const response = await axios.get<Section[]>(`${API_URL}/sections`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sections:', error);
    throw new Error('Failed to fetch sections');
  }
};