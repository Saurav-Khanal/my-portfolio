import { FiExternalLink, FiGithub } from 'react-icons/fi';

/**
 * Project card. Handles all combinations of {image, live, repo}.
 *
 * Project shape (see src/data/projects.js):
 * {
 *   id: 'status-code-explorer',
 *   title: 'Status Code Explorer',
 *   description: '…',
 *   tech: ['HTML', 'CSS', 'JavaScript'],
 *   status: 'completed' | 'in-progress',
 *   live?: 'https://…',
 *   repo?: 'https://…',
 *   image?: importedAsset,
 * }
 */
export default function ProjectCard({ project }) {
  const { title, description, tech, status, live, repo, image } = project;

  const initials = title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const isInProgress = status === 'in-progress';

  return (
    <article className="group flex flex-col h-full bg-surface border border-border rounded-2xl overflow-hidden transition-colors hover:border-accent2/40">
      {/* Media: image or fallback monogram */}
      <div className="relative aspect-video bg-surface-2 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-display text-4xl font-bold text-white/10 select-none">
              {initials}
            </span>
          </div>
        )}

        {/* Status pill */}
        <span
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider ${
            isInProgress
              ? 'bg-accent2/15 text-accent2 border border-accent2/30'
              : 'bg-white/5 text-muted border border-border'
          }`}
        >
          {isInProgress ? 'In progress' : 'Completed'}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-display text-lg font-semibold text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
          {description}
        </p>

        {/* Tech tags */}
        {tech?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-2 text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Links — only render if present. Never render a '#' link. */}
        {(live || repo) && (
          <div className="mt-5 pt-4 border-t border-border flex items-center gap-4 text-sm">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${title} live demo`}
                className="inline-flex items-center gap-1.5 text-muted hover:text-accent2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded"
              >
                <FiExternalLink className="w-4 h-4" />
                Live
              </a>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`View ${title} source on GitHub`}
                className="inline-flex items-center gap-1.5 text-muted hover:text-accent2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded"
              >
                <FiGithub className="w-4 h-4" />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}