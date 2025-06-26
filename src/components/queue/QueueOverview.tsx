import {
  Activity,
  CheckCircle,
  Clock,
  Pause,
  Play,
  XCircle,
} from "lucide-react";
import React from "react";
import { QueueStats } from "../../types/queue";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface QueueOverviewProps {
  stats: QueueStats;
  onConcurrencyChange: (concurrency: number) => void;
  onPauseResume: () => void;
  handleClearJobs:() => void
}

export const QueueOverview: React.FC<QueueOverviewProps> = ({
  stats,
  onConcurrencyChange,
  onPauseResume,
  handleClearJobs,
}) => {
  const completionPercentage =
    stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

  const statCards = [
    {
      title: "Total Projects",
      value: stats.total,
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Waiting",
      value: stats.waiting,
      icon: Clock,
      color: "text-amber-400",
      bgColor: "bg-amber-500/10",
    },
    {
      title: "Active",
      value: stats.active,
      icon: Play,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Failed",
      value: stats.failed,
      icon: XCircle,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statCards.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.title} className="bg-gray-800 border-gray-700 p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <IconComponent className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.title}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Controls and Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Queue Controls */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Queue Controls
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-300">
                  Concurrency
                </label>
                <p className="text-xs text-gray-400">Max parallel judges</p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onConcurrencyChange(Math.max(1, stats.concurrency - 1))
                  }
                  className="h-8 w-8 p-0 border-gray-600 hover:bg-gray-700"
                >
                  -
                </Button>
                <span className="text-white font-medium min-w-[2rem] text-center">
                  {stats.concurrency}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onConcurrencyChange(Math.min(10, stats.concurrency + 1))
                  }
                  className="h-8 w-8 p-0 border-gray-600 hover:bg-gray-700"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-300">
                  Queue Status
                </label>
                <p className="text-xs text-gray-400">
                  {stats.isPaused ? "Processing paused" : "Processing active"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={onPauseResume}
                  variant={stats.isPaused ? "default" : "secondary"}
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  {stats.isPaused ? (
                    <>
                      <Play className="h-4 w-4" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-4 w-4" />
                      <span>Pause</span>
                    </>
                  )}
                </Button>
                <Button
                  disabled={stats.total <= 0}
                  onClick={handleClearJobs}
                  variant="secondary"
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  Clear All
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Progress Overview */}
        <Card className="bg-gray-800 border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Overall Progress
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">Completion Rate</span>
                <span className="text-white font-medium">
                  {completionPercentage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-green-400 h-3 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Success Rate</p>
                <p className="text-white font-medium">
                  {stats.completed + stats.failed > 0
                    ? Math.round(
                        (stats.completed / (stats.completed + stats.failed)) *
                          100
                      )
                    : 0}
                  %
                </p>
              </div>
              <div>
                <p className="text-gray-400">Queue Depth</p>
                <p className="text-white font-medium">
                  {stats.waiting + stats.active}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
