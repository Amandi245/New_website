import Image from 'next/image';

const projects = [
  {
    image: 7,
    alt: 'Leather accessories on a dark surface',
  },
  {
    image: 8,
    alt: 'Close-up of a car headlight',
  },
];

export default function ProjectSection() {
  return (
    <section className="projects" id="portfolio" aria-labelledby="projects-heading">
      <div className="projects-header">
        <h2 id="projects-heading">BEST PROJECT</h2>
        <a href="#project-gallery">
          SEE MORE <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="project-gallery" id="project-gallery">
        <div className="project-image project-featured">
          <Image
            src="/images/Rectangle%206.png"
            alt="Luxury watch with a leather strap"
            fill
            sizes="(max-width: 768px) 96vw, 1200px"
            unoptimized
          />
        </div>
        {projects.map(({ image, alt }) => (
          <div className="project-image project-card" key={image}>
            <Image
              src={`/images/Rectangle%20${image}.png`}
              alt={alt}
              fill
              sizes="(max-width: 767px) 90vw, (max-width: 1024px) 46vw, 600px"
              unoptimized
            />
          </div>
        ))}
      </div>
    </section>
  );
}
