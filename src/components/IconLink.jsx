/**
 * Accessible icon-only link.
 *
 * Props:
 *   href      — URL or mailto:
 *   label     — accessible name (required)
 *   children  — the icon element
 *   external  — defaults to true; set false for mailto or internal links
 *   className — optional additional classes
 */
export default function IconLink({
  href,
  label,
  children,
  external = true,
  className = '',
}) {
  const isMailto = href.startsWith('mailto:');
  const shouldOpenNewTab = external && !isMailto;

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(shouldOpenNewTab
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg text-muted hover:text-accent2 hover:bg-surface transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent2 focus-visible:ring-offset-2 focus-visible:ring-offset-base ${className}`}
    >
      {children}
    </a>
  );
}