
import React, { useState, useEffect, useCallback } from 'react';
import { QueueOverview } from './QueueOverview';
import { ProjectTabs } from './ProjectTabs';
import { ProjectList } from './ProjectList';
import { QueueProject, QueueStats, ProjectStatus } from '../../types/queue';
import { useToast } from '../../hooks/use-toast';

const QueueDashboard: React.FC = () => {
  const [projects, setProjects] = useState<QueueProject[]>([]);
  const [stats, setStats] = useState<QueueStats>({
    total: 0,
    waiting: 0,
    active: 0,
    completed: 0,
    failed: 0,
    concurrency: 3,
    isPaused: false
  });
  const [activeTab, setActiveTab] = useState<ProjectStatus>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  // Mock data for demonstration
  const mockProjects: QueueProject[] = [
    {
      jobId: 'job-001',
      projectId: 'proj-001',
      projectName: 'E-commerce Dashboard',
      challengeName: 'Full Stack Challenge',
      status: 'active',
      progress: 65,
      createdAt: '2024-01-20T10:30:00Z',
      startedAt: '2024-01-20T10:32:00Z',
      retryCount: 0
    },
    {
      jobId: 'job-002',
      projectId: 'proj-002',
      projectName: 'Weather App',
      challengeName: 'Frontend Challenge',
      status: 'waiting',
      progress: 0,
      createdAt: '2024-01-20T10:35:00Z',
      retryCount: 0
    },
    {
      jobId: 'job-003',
      projectId: 'proj-003',
      projectName: 'Task Manager',
      challengeName: 'React Challenge',
      status: 'completed',
      progress: 100,
      createdAt: '2024-01-20T09:15:00Z',
      startedAt: '2024-01-20T09:17:00Z',
      completedAt: '2024-01-20T10:25:00Z',
      result: { score: 85, feedback: 'Excellent implementation' },
      retryCount: 0
    },
    {
      jobId: 'job-004',
      projectId: 'proj-004',
      projectName: 'Chat Application',
      challengeName: 'WebSocket Challenge',
      status: 'failed',
      progress: 0,
      createdAt: '2024-01-20T09:45:00Z',
      startedAt: '2024-01-20T09:47:00Z',
      error: 'Build failed: Missing dependency @types/socket.io',
      retryCount: 1
    },
    {
      jobId: 'job-005',
      projectId: 'proj-005',
      projectName: 'Portfolio Website',
      challengeName: 'Design Challenge',
      status: 'active',
      progress: 25,
      createdAt: '2024-01-20T10:40:00Z',
      startedAt: '2024-01-20T10:42:00Z',
      retryCount: 0
    }
  ];

  const fetchData = useCallback(async () => {
    try {
      // Simulate API calls with mock data
      setProjects(mockProjects);
      
      const mockStats: QueueStats = {
        total: mockProjects.length,
        waiting: mockProjects.filter(p => p.status === 'waiting').length,
        active: mockProjects.filter(p => p.status === 'active').length,
        completed: mockProjects.filter(p => p.status === 'completed').length,
        failed: mockProjects.filter(p => p.status === 'failed').length,
        concurrency: 3,
        isPaused: false
      };
      
      setStats(mockStats);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to fetch queue data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch queue data",
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleRetryProject = async (jobId: string) => {
    try {
      console.log(`Retrying project ${jobId}`);
      toast({
        title: "Project Queued",
        description: "Project has been queued for retry",
      });
      // Simulate retry by updating project status
      setProjects(prev => prev.map(p => 
        p.jobId === jobId 
          ? { ...p, status: 'waiting' as const, progress: 0, error: undefined, retryCount: p.retryCount + 1 }
          : p
      ));
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to retry project",
        variant: "destructive",
      });
    }
  };

  const handleRemoveProject = async (jobId: string) => {
    try {
      console.log(`Removing project ${jobId}`);
      setProjects(prev => prev.filter(p => p.jobId !== jobId));
      toast({
        title: "Project Removed",
        description: "Project has been removed from the queue",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove project",
        variant: "destructive",
      });
    }
  };

  const handleConcurrencyChange = async (newConcurrency: number) => {
    try {
      console.log(`Setting concurrency to ${newConcurrency}`);
      setStats(prev => ({ ...prev, concurrency: newConcurrency }));
      toast({
        title: "Concurrency Updated",
        description: `Queue concurrency set to ${newConcurrency}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update concurrency",
        variant: "destructive",
      });
    }
  };

  const handlePauseResume = async () => {
    try {
      const newPausedState = !stats.isPaused;
      setStats(prev => ({ ...prev, isPaused: newPausedState }));
      toast({
        title: newPausedState ? "Queue Paused" : "Queue Resumed",
        description: newPausedState ? "Queue processing has been paused" : "Queue processing has been resumed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to pause/resume queue",
        variant: "destructive",
      });
    }
  };

  const filteredProjects = projects.filter(project => {
    const matchesTab = activeTab === 'all' || project.status === activeTab;
    const matchesSearch = project.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.challengeName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Judging Service Queue</h1>
          <p className="text-gray-400">Monitor and manage project evaluation queue</p>
        </div>

        <QueueOverview 
          stats={stats}
          onConcurrencyChange={handleConcurrencyChange}
          onPauseResume={handlePauseResume}
        />

        <div className="mt-8">
          <ProjectTabs 
            activeTab={activeTab}
            onTabChange={setActiveTab}
            stats={stats}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <ProjectList 
            projects={filteredProjects}
            onRetry={handleRetryProject}
            onRemove={handleRemoveProject}
          />
        </div>
      </div>
    </div>
  );
};

export default QueueDashboard;
