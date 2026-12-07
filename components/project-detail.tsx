import Image from 'next/image';
import type { ProjectDetail as Project } from './project-details';

export function ProjectDetail({
  project,
  popup = false,
}: {
  project: Project;
  popup?: boolean;
}) {
  const Heading = popup ? 'h2' : 'h1';
  const SectionHeading = popup ? 'h3' : 'h2';

  return (
    <article className="project-detail">
      <header className="project-detail-intro">
        <p className="project-kicker">{project.kicker ?? 'Robotics / VEX U'}</p>
        <Heading id="project-detail-title">{project.title}</Heading>
        <p className="project-subtitle">{project.subtitle}</p>
      </header>
      <div className="project-overview">
        <figure className="project-hero-image">
          <Image {...project.image} src={project.image.src} unoptimized />
          <figcaption>Full robot CAD assembly</figcaption>
        </figure>
        <div className="project-overview-copy">
          <SectionHeading>Objective</SectionHeading>
          <p>{project.objective}</p>
          <SectionHeading>My role</SectionHeading>
          <p>{project.role}</p>
        </div>
      </div>
      <dl className="project-specs">
        {project.specs.map((spec) => (
          <div key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
      <div className="project-subsystems">
        {project.sections.map((section) => (
          <section
            className={`project-subsystem${section.image ? ' has-image' : ''}`}
            key={section.title}
          >
            <div>
              <SectionHeading>{section.title}</SectionHeading>
              <p>{section.description}</p>
              {section.points.length > 0 && (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
            {section.image && (
              <figure>
                <Image {...section.image} src={section.image.src} unoptimized />
                <figcaption>{section.title} CAD</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>
      <section className="project-build-photos">
        <SectionHeading>Build photos</SectionHeading>
        <div className="project-photo-grid">
          {project.photos.map((photo) => (
            <figure key={photo.title}>
              {photo.image ? (
                <Image {...photo.image} unoptimized />
              ) : (
                <div className="project-photo-placeholder">
                  <span>Real photo needed</span>
                  <strong>{photo.title}</strong>
                </div>
              )}
              <figcaption>{photo.description}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      {project.awards.length > 0 && (
        <section className="project-awards">
          <SectionHeading>Awards &amp; recognition</SectionHeading>
          <p className="project-awards-note">
            Team results for this competition season.
          </p>
          <dl>
            {project.awards.map((award) => (
              <div key={award.event}>
                <dt>{award.event}</dt>
                <dd>{award.recognition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}
