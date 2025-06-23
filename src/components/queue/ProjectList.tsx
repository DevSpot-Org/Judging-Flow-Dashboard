
import React from 'react';
import { QueueProject } from '../../types/queue';
import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
  projects: QueueProject[];
  onRetry: (jobId: string) => void;
  onRemove: (jobId: string) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  onRetry,
  onRemove
}) => {
  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-300 mb-2">No projects found</h3>
        <p className="text-gray-400">No projects match your current filters.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {projects.map((project) => (
        <ProjectCard
          key={project.jobId}
          project={project}
          onRetry={onRetry}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};
