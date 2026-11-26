const links = [
  ['About Us', 'about'],
  ['Services', 'services'],
  ['Project', 'portfolio'],
  ['FAQ', 'faq'],
];

export default function Navbar() {
  return (
    <header className="nav">
      <a className="brand" href="#home">
        Oxaley
      </a>
      <nav aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <a className="contact" href="#contact">
        CONTACT US <span aria-hidden="true">→</span>
      </a>
    </header>
  );
}
