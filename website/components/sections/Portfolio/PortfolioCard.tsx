// components/sections/Portfolio/PortfolioCard.tsx
import type React from "react";
import { Portfolio } from "@/lib/portfolioService";

interface PortfolioCardProps {
  project: Portfolio;
  onSelect: () => void;
}

export default function PortfolioCard({
  project,
  onSelect,
}: PortfolioCardProps) {
  const open = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.preventDefault();
    onSelect();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") open(event);
      }}
      className="group w-[280px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-brand-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:w-[320px]"
    >
      {project.coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-gray-50 text-sm text-gray-400">
          No preview image
        </div>
      )}

      <div className="p-6">
        {project.category && (
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-brand-700">
            {project.category}
          </p>
        )}

        <h3 className="mb-2 text-base font-semibold text-gray-900">
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-gray-500">
          {project.description}
        </p>

        {project.techStack.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="text-sm font-medium text-brand-700 hover:underline"
          >
            View Live →
          </a>
        )}
      </div>
    </div>
  );
}
