import {
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Play,
  RefreshCw,
  Target,
  Trash2,
  XCircle,
} from "lucide-react";
import React, { useState } from "react";
import { QueueProject } from "../../types/queue";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface ProjectCardProps {
  project: QueueProject;
  onRetry: (jobId: string) => void;
  onRemove: (jobId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onRetry,
  onRemove,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusIcon = () => {
    switch (project.status) {
      case "waiting":
        return <Clock className="h-5 w-5 text-amber-400" />;
      case "active":
        return <Play className="h-5 w-5 text-emerald-400" />;
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-400" />;
    }
  };

  const getStatusColor = () => {
    switch (project.status) {
      case "waiting":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "active":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "completed":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "failed":
        return "bg-red-500/10 text-red-400 border-red-500/20";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getTimeElapsed = () => {
    if (!project.startedAt) return null;
    const start = new Date(project.startedAt);
    const end = project.completedAt
      ? new Date(project.completedAt)
      : new Date();
    const elapsed = Math.round((end.getTime() - start.getTime()) / 1000);

    if (elapsed < 60) return `${elapsed}s`;
    if (elapsed < 3600) return `${Math.round(elapsed / 60)}m`;
    return `${Math.round(elapsed / 3600)}h`;
  };

  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-3">
              {getStatusIcon()}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white truncate">
                 {project.projectId} - {project.projectName}
                </h3>
                <div className="flex items-center space-x-4 mt-1">
                  <Badge
                    variant="secondary"
                    className="bg-gray-700 text-gray-300"
                  >
                    <Target className="h-3 w-3 mr-1" />
                    {project.challengeName}
                  </Badge>
                  <Badge className={getStatusColor()}>
                    {project.status.charAt(0).toUpperCase() +
                      project.status.slice(1)}
                  </Badge>
                  {project.retryCount > 0 && (
                    <Badge
                      variant="outline"
                      className="text-amber-400 border-amber-500/30"
                    >
                      Retry #{project.retryCount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            {(project.status === "active" || project.progress > 0) && (
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Progress</span>
                  <span className="text-white font-medium">
                    {project.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-green-400 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                {project.status === "active" && getTimeElapsed() && (
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-4">
                    Running for {getTimeElapsed()}
                    {project.progressMessage && (
                      <span>Message - {project?.progressMessage}</span>
                    )}
                  </p>
                )}
              </div>
            )}

            {/* Timestamps */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-3">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Created: {formatDate(project.createdAt)}</span>
              </div>
              {project.startedAt && (
                <div className="flex items-center space-x-1">
                  <Play className="h-3 w-3" />
                  <span>Started: {formatDate(project.startedAt)}</span>
                </div>
              )}
              {project.completedAt && (
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-3 w-3" />
                  <span>Completed: {formatDate(project.completedAt)}</span>
                </div>
              )}
            </div>

            {/* Error Message */}
            {project.error && (
              <div className="mb-4">
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-red-400 text-sm font-medium">
                      Error occurred
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="text-red-400 hover:text-red-300 h-6 w-6 p-0"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {isExpanded && (
                    <p className="text-red-300 text-sm mt-2 font-mono bg-red-500/5 p-2 rounded">
                      {project.error}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Success Result */}
            {project.result && project.status === "completed" && (
              <div className="mb-4">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <p className="text-green-400 text-sm font-medium mb-1">
                    Evaluation Complete
                  </p>

                  {project.result.allReviews.map((review) => (
                    <div className="flex flex-col gap-1 mb-3">
                      <div className="flex items-center gap-2">
                        <p className="text-white text-sm">
                          Challenge {review.challenge_id}:
                        </p>
                        <p className="text-green-300 text-sm">
                          Score: {review.score}/10
                        </p>
                      </div>

                      <p className="text-xs text-white">
                        General Comments: {review.general_comments_summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
            {project.status === "failed" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRetry(project.jobId)}
                className="border-emerald-600 text-emerald-400 hover:bg-emerald-600 hover:text-white"
              >
                <RefreshCw className="h-4 w-4 mr-1" />
                Retry
              </Button>
            )}
            {(project.status === "waiting" || project.status === "failed") && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRemove(project.jobId)}
                className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
