import { projectId, publicAnonKey } from '../../../utils/supabase/info';

export async function testSupabaseConnection() {
  const healthUrl = `https://${projectId}.supabase.co/functions/v1/make-server-7e8e08d2/health`;
  
  console.log('Testing Supabase connection...');
  console.log('Health URL:', healthUrl);
  
  try {
    const response = await fetch(healthUrl, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    
    console.log('Health check status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('Health check response:', data);
      return true;
    } else {
      console.error('Health check failed with status:', response.status);
      const text = await response.text();
      console.error('Response:', text);
      return false;
    }
  } catch (error) {
    console.error('Health check error:', error);
    return false;
  }
}