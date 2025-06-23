export interface QueueProject {
  jobId: string;
  projectId: string;
  projectName: string;
  challengeName: string;
  status: "waiting" | "active" | "completed" | "failed";
  progress: number; // 0-100
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  error?: string;
  result?: JudgingResult;
  retryCount: number;
  progressMessage?:string
}

interface JudgingResult {
  allReviews: {
    ai_judged: boolean;
    business_feedback: string;
    business_score: number;
    business_summary: string;
    challenge_id: number;
    created_at: string;
    general_comments: string;
    general_comments_summary: string;
    id: number;
    innovation_feedback: string;
    innovation_score: number;
    innovation_summary: string;
    project_id: number;
    score: number;
    technical_feedback: string;
    technical_score: number;
    technical_summary: string;
    updated_at: string | null;
    ux_feedback: string;
    ux_score: number;
    ux_summary: string;
  }[];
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

export type ProjectStatus =
  | "all"
  | "waiting"
  | "active"
  | "completed"
  | "failed";
