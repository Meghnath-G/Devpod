import api from './api';

export interface DashboardStats {
  total_requests: number;
  tokens_used: number;
  active_model: string;
}

export interface RequestLogResponse {
  id: string;
  user_id: string;
  prompt: string;
  response?: string;
  task_type: string;
  language?: string;
  framework?: string;
  model_used: string;
  execution_mode: string;
  tokens_generated: number;
  response_time: number;
  status: string;
  created_at: string;
}

export interface HistoryResponse {
  items: RequestLogResponse[];
  total: number;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get('/api/dashboard/stats');
  return response.data;
};

export const getHistory = async (
  limit: number = 6, 
  offset: number = 0,
  taskType?: string,
  language?: string,
  timeRange?: string,
  search?: string
): Promise<HistoryResponse> => {
  const params: Record<string, any> = { limit, offset };
  
  if (taskType && taskType !== 'All Task Types') {
    if (taskType === 'Generate Code') params.task_type = 'generate_code';
    else if (taskType === 'Bug Fix') params.task_type = 'debug';
    else if (taskType === 'Code Explanation') params.task_type = 'explain';
    else if (taskType === 'Generate Tests') params.task_type = 'generate_tests';
    else params.task_type = taskType.toLowerCase().trim().replace(/\s+/g, '_');
  }
  
  if (language && language !== 'All Languages') params.language = language;
  
  if (timeRange) {
    if (timeRange === 'Last 24 Hours') params.time_range = 'today';
    else if (timeRange === 'Last 7 Days') params.time_range = 'week';
    else if (timeRange === 'Last 30 Days') params.time_range = 'month';
  }
  
  if (search && search.trim()) params.search = search.trim();

  const response = await api.get('/api/history', { params });
  return response.data;
};
