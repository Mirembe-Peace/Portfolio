import type { Project } from '../data/projects.ts';

// One card for every project. `kind` picks the layout in App.css:
// experience and video are full-width, product and software are half-width,
// and project is the compact card.
function ProjectCard({ project }: { project: Project }) {
  const { id, title, kind, category, discipline, description, tags, image, imageAlt } = project;
  const { logo, role, period, related, action } = project;
  const external = { href: action?.href, target: '_blank', rel: 'noopener noreferrer' };
  const picture = <img src={image} alt={imageAlt} loading="lazy" decoding="async" />;

  return (
    <article id={id} className={`card-${kind} project-card`}>
      {kind === 'video' ? (
        // The "Watch Video" button is the accessible link; this is a larger click target for it.
        <a className="project-media" {...external} tabIndex={-1} aria-hidden="true">
          {picture}
          <span className="play"></span>
        </a>
      ) : (
        <div className="project-media">{picture}</div>
      )}

      <div className="project-body">
        <p className={`project-category text-${discipline}`}>{category}</p>
        <div className="project-heading">
          {logo && <img src={logo} alt="" width="40" height="40" loading="lazy" />}
          <h3>{title}</h3>
        </div>
        {role && <p className="project-role">{role}</p>}
        {period && <p className="project-period">{period}</p>}
        <p className="project-info">{description}</p>
        {related && (
          <p className="project-related">
            {related.label} <a href={`#${related.id}`}>{related.title}</a>
          </p>
        )}
        <ul className="tags" aria-label="Tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {action && (
          <a className={kind === 'project' ? 'project-link' : 'btn btn-primary'} {...external}>
            {action.label}
            <span className="visually-hidden"> ({title}, opens in a new tab)</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
