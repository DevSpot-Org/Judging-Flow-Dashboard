
export interface QueueProject {
  jobId: string;
  projectId: string;
  projectName: string;
  challengeName: string;
  status: 'waiting' | 'active' | 'completed' | 'failed';
  progress: number; // 0-100
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
  result?: any;
  retryCount: number;
}

export interface QueueStats {
  total: number;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  concurrency: number;
  isPaused: boolean;
}

export type ProjectStatus = 'all' | 'waiting' | 'active' | 'completed' | 'failed';
