import Image from 'next/image';

const featuredProjects = [
  { name: 'Horigo Style', number: '03' },
  { name: 'Lordsleep App', number: '04', active: true },
  { name: 'Datingford', number: '05' },
  { name: 'Holigan', number: '06' },
];

export default function ShowcaseSection() {
  return (
    <section className="showcase" aria-label="Featured projects">
      <Image
        className="showcase-background"
        src="/images/section4.png"
        alt=""
        fill
        sizes="(max-width: 768px) 96vw, 1200px"
        unoptimized
      />
      <div className="showcase-shade" aria-hidden="true" />
      <ul className="showcase-projects">
        {featuredProjects.map(({ name, number, active }) => (
          <li className={active ? 'is-active' : ''} key={number}>
            <span>{name}</span>
            <span className="showcase-number">{number}</span>
          </li>
        ))}
      </ul>
      <div className="showcase-progress" aria-label="Project 4 of 8">
        <span className="showcase-progress-mark" />
        <p>
          <span>04</span>
          <span className="showcase-total">/08</span>
        </p>
      </div>
    </section>
  );
}
