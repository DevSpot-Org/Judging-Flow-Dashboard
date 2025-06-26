import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { useToast } from "../../hooks/use-toast";
import { ProjectStatus, QueueProject, QueueStats } from "../../types/queue";
import { ProjectList } from "./ProjectList";
import { ProjectTabs } from "./ProjectTabs";
import { QueueOverview } from "./QueueOverview";

const QueueDashboard: React.FC = () => {
  const [projects, setProjects] = useState<QueueProject[]>([]);
  const [stats, setStats] = useState<QueueStats>({
    total: 0,
    waiting: 0,
    active: 0,
    completed: 0,
    failed: 0,
    concurrency: 3,
    isPaused: false,
  });
  const [activeTab, setActiveTab] = useState<ProjectStatus>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const BASE_URL = "https://devspot-judge-agent.onrender.com";

  const fetchData = useCallback(async () => {
    try {
      const projectsResponse = await axios.get(`${BASE_URL}/queue/projects`);
      const projects = projectsResponse?.data;

      // Simulate API calls with mock data
      setProjects(projects?.projects);

      const response = await axios.get(`${BASE_URL}/queue/stats`);
      const projectStats = response?.data as QueueStats;

      projectStats && setStats(projectStats);

      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch queue data:", error);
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
      await axios.post(`${BASE_URL}/queue/retry/${jobId}`);

      toast({
        title: "Project Queued",
        description: "Project has been queued for retry",
      });
      // Simulate retry by updating project status
      setProjects((prev) =>
        prev.map((p) =>
          p.jobId === jobId
            ? {
                ...p,
                status: "waiting" as const,
                progress: 0,
                error: undefined,
                retryCount: p.retryCount + 1,
              }
            : p
        )
      );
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
      await axios.delete(`${BASE_URL}/queue/projects/${jobId}`);

      setProjects((prev) => prev.filter((p) => p.jobId !== jobId));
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

      await axios.put(`${BASE_URL}/queue/concurrency`, {
        concurrency: newConcurrency,
      });

      setStats((prev) => ({ ...prev, concurrency: newConcurrency }));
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

  const handleClearJobs = async () => {
    try {
      await axios.delete(`${BASE_URL}/queue/all`);

      setProjects([]);

      setStats((prev) => ({
        ...prev,
        total: 0,
        waiting: 0,
        active: 0,
        completed: 0,
        failed: 0,
      }));

      toast({
        title: "Cleared Jobs",
        description: `Cleared all Jobs`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to clear jobs",
        variant: "destructive",
      });
    }
  };

  const handlePauseResume = async () => {
    try {
      const newPausedState = !stats.isPaused;

      const val = stats.isPaused ? "resume" : "pause";

      await axios.post(`${BASE_URL}/queue/${val}`);

      setStats((prev) => ({ ...prev, isPaused: newPausedState }));
      toast({
        title: newPausedState ? "Queue Paused" : "Queue Resumed",
        description: newPausedState
          ? "Queue processing has been paused"
          : "Queue processing has been resumed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to pause/resume queue",
        variant: "destructive",
      });
    }
  };

  const filteredProjects = projects
    // Remove duplicates based on projectId
    .filter(
      (project, index, self) =>
        index === self.findIndex((p) => p.projectId === project.projectId)
    )
    // Apply tab and search filters
    .filter((project) => {
      const matchesTab = activeTab === "all" || project.status === activeTab;
      const matchesSearch =
        project.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.challengeName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500 mb-8"></div>
        <p className="text-emerald-500 text-lg">
          The server is currently starting up, please wait for a few minutes...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Judging Service Queue
          </h1>
          <p className="text-gray-400">
            Monitor and manage project evaluation queue
          </p>
        </div>

        <QueueOverview
          stats={stats}
          onConcurrencyChange={handleConcurrencyChange}
          onPauseResume={handlePauseResume}
          handleClearJobs={handleClearJobs}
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
