import Image from 'next/image';
import type { ProjectDetail as Project } from './project-details';

export function ProjectDetail({
  project,
  popup = false,
  headingId = 'project-detail-title',
}: {
  project: Project;
  popup?: boolean;
  headingId?: string;
}) {
  const Heading = popup ? 'h2' : 'h1';
  const SectionHeading = popup ? 'h3' : 'h2';

  return (
    <article className="project-detail">
      <header className="project-detail-intro">
        <a
          className="project-print-source"
          href={`https://brandon-liu.github.io/projects/${project.slug}`}
        >
          Brandon Liu · brandon-liu.github.io/projects/{project.slug}
        </a>
        <p className="project-kicker">{project.kicker ?? 'Robotics / VEX U'}</p>
        <Heading id={headingId}>{project.title}</Heading>
        <p className="project-subtitle">{project.subtitle}</p>
      </header>
      <div className="project-overview">
        <figure className="project-hero-image">
          <Image {...project.image} src={project.image.src} unoptimized />
          <figcaption>{project.imageCaption}</figcaption>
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
            className={`project-subsystem${section.image || section.video ? ' has-media' : ''}`}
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
                <figcaption>
                  {section.imageCaption ?? section.image.alt}
                </figcaption>
              </figure>
            )}
            {section.video && (
              <figure>
                <video
                  controls
                  playsInline
                  muted
                  preload="metadata"
                  width={section.video.width}
                  height={section.video.height}
                  poster={section.video.poster}
                  aria-label={section.title}
                >
                  <source src={section.video.src} type="video/mp4" />
                  Your browser does not support embedded video.{' '}
                  <a href={section.video.src}>
                    Download the teleoperation video
                  </a>
                  .
                </video>
                {section.video.poster && (
                  <Image
                    className="print-video-preview"
                    src={section.video.poster}
                    alt={section.video.caption}
                    width={section.video.width}
                    height={section.video.height}
                    loading="eager"
                    unoptimized
                  />
                )}
                <figcaption>{section.video.caption}</figcaption>
                <a
                  className="print-video-link"
                  href={`https://brandon-liu.github.io/projects/${project.slug}`}
                >
                  Watch video: brandon-liu.github.io/projects/{project.slug}
                </a>
              </figure>
            )}
          </section>
        ))}
      </div>
      <section className="project-build-photos">
        <SectionHeading>Build gallery</SectionHeading>
        <div className="project-photo-grid">
          {project.photos.map((photo) => (
            <figure key={photo.title}>
              {photo.image ? (
                <Image {...photo.image} unoptimized />
              ) : photo.video ? (
                <>
                  <video
                    controls
                    playsInline
                    muted
                    preload="metadata"
                    width={photo.video.width}
                    height={photo.video.height}
                    poster={photo.video.poster}
                    aria-label={photo.description}
                  >
                    <source src={photo.video.src} type="video/mp4" />
                    Your browser does not support embedded video.{' '}
                    <a href={photo.video.src}>Download the video</a>.
                  </video>
                  <Image
                    className="print-video-preview"
                    src={photo.video.poster}
                    alt={photo.description}
                    width={photo.video.width}
                    height={photo.video.height}
                    loading="eager"
                    unoptimized
                  />
                </>
              ) : (
                <div className="project-photo-placeholder">
                  <span>Image pending</span>
                  <strong>{photo.title}</strong>
                </div>
              )}
              <figcaption>{photo.description}</figcaption>
              {photo.video && (
                <a
                  className="print-video-link"
                  href={`https://brandon-liu.github.io/projects/${project.slug}`}
                >
                  Watch video: brandon-liu.github.io/projects/{project.slug}
                </a>
              )}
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
