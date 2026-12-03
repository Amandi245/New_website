'use client';

import Image from 'next/image';
import { useState } from 'react';

const services = [
  {
    title: 'Mobile App\nDesign',
    description:
      'We help your business create mobile apps that are not only attractive, but also functional.',
    image: '/images/Rectangle%209%20(1).png',
    imageAlt: 'Hand holding a smartphone',
  },
  {
    title: 'Website\nDesign',
    description:
      'We create websites that are responsive, modern and easy to navigate, helping your business look professional and reach your audience effectively.',
    image: '/images/Rectangle%209.png',
    imageAlt: 'Black product package',
  },
  {
    title: 'Development',
    description:
      'We use the latest technology to ensure the products we make are not only efficient, but can also grow with your business needs.',
    image: '/images/Rectangle%209%20(2).png',
    imageAlt: 'Code displayed on a computer monitor',
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(1);

  return (
    <section className="services" id="services" aria-label="Our services">
      {services.map(({ title, description, image, imageAlt }, index) => (
        <button
          className={`service-row${activeService === index ? ' is-active' : ''}`}
          key={title}
          type="button"
          aria-pressed={activeService === index}
          onClick={() => setActiveService(index)}
        >
          <h2>{title.split('\n').map((line) => <span key={line}>{line}</span>)}</h2>
          <div className="service-visual">
            <Image src={image} alt={imageAlt} fill sizes="(max-width: 767px) 96px, (max-width: 1024px) 80px, 64px" unoptimized />
          </div>
          <p>{description}</p>
        </button>
      ))}
    </section>
  );
}
