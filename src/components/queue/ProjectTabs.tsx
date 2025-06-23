
import React from 'react';
import { ProjectStatus, QueueStats } from '../../types/queue';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';

interface ProjectTabsProps {
  activeTab: ProjectStatus;
  onTabChange: (tab: ProjectStatus) => void;
  stats: QueueStats;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const ProjectTabs: React.FC<ProjectTabsProps> = ({
  activeTab,
  onTabChange,
  stats,
  searchQuery,
  onSearchChange
}) => {
  const tabs = [
    { id: 'all' as ProjectStatus, label: 'All', count: stats.total },
    { id: 'waiting' as ProjectStatus, label: 'Waiting', count: stats.waiting },
    { id: 'active' as ProjectStatus, label: 'Active', count: stats.active },
    { id: 'completed' as ProjectStatus, label: 'Completed', count: stats.completed },
    { id: 'failed' as ProjectStatus, label: 'Failed', count: stats.failed }
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 mb-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 bg-gray-800 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
              ${activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }
            `}
          >
            {tab.label}
            <span className={`
              ml-2 px-2 py-0.5 rounded-full text-xs
              ${activeTab === tab.id
                ? 'bg-emerald-700 text-emerald-100'
                : 'bg-gray-600 text-gray-300'
              }
            `}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-64">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search projects..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-emerald-500"
        />
      </div>
    </div>
  );
};
