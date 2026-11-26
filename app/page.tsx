import Image from 'next/image';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
export default function Home(){return <main>
<Navbar />
<HeroSection />
<section className="content" id="portfolio"><p className="eyebrow">SELECTED WORK</p><h2>Our portfolio.</h2><div className="work-grid">{[1,2,3].map(i=><article key={i}><Image src={`/images/project-${i}.png`} alt={`Selected project ${i}`} width={392} height={240} unoptimized/><p>Project 0{i}</p></article>)}</div></section>
<section className="content" id="about"><p className="eyebrow">ABOUT US</p><h2>Design with a story.</h2><p>Oxaley is a creative studio exploring the connection between narrative and design.</p></section><section className="content" id="services"><p className="eyebrow">SERVICES</p><h2>Creative direction. Digital design.</h2></section><section className="content" id="faq"><p className="eyebrow">FAQ</p><h2>Questions?</h2><details><summary>How can we start a project?</summary><p>Get in touch to discuss your ideas.</p></details></section><footer className="content" id="contact"><p className="eyebrow">CONTACT US</p><h2>Let's create something.</h2><a href="#home">Back to top ↑</a></footer></main>}
