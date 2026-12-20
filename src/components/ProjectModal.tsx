import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { type ProjectItem } from '../data/siteData';
import { PortfolioImage } from './PortfolioImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (topic: string) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-xl max-w-xl w-full overflow-hidden shadow-xl flex flex-col max-h-[90vh] overflow-y-auto">
        <div className="relative aspect-video bg-light-surface-container-low shrink-0">
          <PortfolioImage src={project.image} alt={project.title} label={project.title} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center text-light-on-surface shadow-sm hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <p className="font-label text-label-sm text-light-primary">{project.category}</p>
          <h3 id="project-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            {project.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{project.description}</p>

          <div className="pt-gutter-sm border-t border-light-outline-variant/60 mt-gutter-xs flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md text-light-on-surface">Deliverables</p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-1">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  <Check className="w-3.5 h-3.5 text-light-secondary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
            {project.outcome}
          </p>

          <div className="pt-gutter-md flex justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSimilar(`Similar Project: ${project.title}`);
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Similar Solution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
