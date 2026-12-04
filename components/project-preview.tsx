'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { ProjectDetail } from './project-detail';
import { findProjectDetail } from './project-details';

const ProjectPreviewContext = createContext<((slug: string) => void) | null>(
  null,
);

export function ProjectPreviewProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const project = slug ? findProjectDetail(slug) : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  return (
    <ProjectPreviewContext.Provider value={setSlug}>
      {children}
      {project && (
        <dialog
          className="project-dialog"
          ref={dialogRef}
          aria-labelledby="project-detail-title"
          onClose={() => setSlug(null)}
          onPointerDown={(event) => {
            if (event.target !== event.currentTarget) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            )
              event.currentTarget.close();
          }}
        >
          <div className="project-dialog-toolbar">
            <a href={`/projects/${project.slug}`}>Open project page</a>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={`Close ${project.title}`}
            >
              <span>Close</span>
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          <ProjectDetail project={project} popup />
        </dialog>
      )}
    </ProjectPreviewContext.Provider>
  );
}

export function ProjectPreviewLink({
  slug,
  children,
  className,
  tabIndex,
}: {
  slug: string;
  children: ReactNode;
  className?: string;
  tabIndex?: number;
}) {
  const openProject = useContext(ProjectPreviewContext);
  return (
    <a
      href={`/projects/${slug}`}
      className={className}
      tabIndex={tabIndex}
      aria-haspopup={openProject ? 'dialog' : undefined}
      onClick={(event) => {
        if (
          !openProject ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        openProject(slug);
      }}
    >
      {children}
    </a>
  );
}
