import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectSection from './components/ProjectSection';
import ServicesSection from './components/ServicesSection';
import ShowcaseSection from './components/ShowcaseSection';
import FaqFooter from './components/FaqFooter';
export default function Home(){return <main>
<Navbar />
<HeroSection />
<section className="about" id="about" aria-labelledby="about-heading">
  <h2 id="about-heading">
    At oxaley - we believe
    <br />{' '}
    that design is not just
    <br />{' '}
    about appearance but
    <br />{' '}
    <span>
      also about creating -
      <br />{' '}
      immersive and
      <br />{' '}
      meaningful - experiences.
    </span>
  </h2>
  <div className="about-details">
    <p className="about-label">ABOUT US</p>
    <div>
      <p className="about-description">
        We combine creativity and technology deliver results that not only meet
        expectations, but exceed them.
      </p>
      <a className="learn-more" href="#about">
        LEARN MORE <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</section>
<ProjectSection />
<ServicesSection />
<ShowcaseSection />
<FaqFooter />
</main>}
