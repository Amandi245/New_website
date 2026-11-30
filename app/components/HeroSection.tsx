import Image from 'next/image';

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="headline">
      <h1 id="headline">
        Crafting
        <br />
        narrative
        <br />
        <span>
          through
          <br />
          design
        </span>
      </h1>
      <div className="hero-bottom">
        <a className="portfolio-link" href="#portfolio">
          SEE OUR PORTFOLIO
        </a>
        <a className="previews" href="#portfolio" aria-label="View selected projects">
          {[3, 4, 5].map((imageNumber, index) => (
            <Image
              key={imageNumber}
              src={`/images/Rectangle%20${imageNumber}.png`}
              alt={`Project preview ${index + 1}`}
              width={196}
              height={120}
              unoptimized
            />
          ))}
        </a>
        <a className="scroll" href="#about">
          SCROLL NOW <span className="arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
