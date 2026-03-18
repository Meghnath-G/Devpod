import api from './api';

export interface AIRequest {
  task_type: string;
  prompt?: string;
  code?: string;
  language?: string;
  framework?: string;
  engine_override?: string;
  target_model?: string;
}

export interface AIResponse {
  response: string;
  tokens_generated: number;
  execution_time: number;
  model_used: string;
  mode: string;
  status: string;
}

export const generateCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/generate', req);
  return response.data;
};

export const refactorCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/refactor', req);
  return response.data;
};

export const debugCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/debug', req);
  return response.data;
};

export const explainCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/explain', req);
  return response.data;
};

export const generateTests = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/test', req);
  return response.data;
};

export const documentCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/document', req);
  return response.data;
};

export const optimizeCode = async (req: AIRequest): Promise<AIResponse> => {
  const response = await api.post('/api/ai/optimize', req);
  return response.data;
};
