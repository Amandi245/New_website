const questions = [
  {
    question: 'What services does Oxaley offer?',
    answer:
      'Oxaley offers creative direction, branding, website design, mobile app design, and development.',
  },
  {
    question: 'How does Oxaley work with clients?',
    answer:
      'We work collaboratively, from the first conversation and discovery through design, feedback, and delivery.',
  },
  {
    question: 'How long does it take to complete a design project?',
    answer:
      'The timeline depends on the scope and complexity of the project. We agree on milestones before work begins.',
  },
  {
    question: 'Does Oxaley design projects for mobile apps?',
    answer:
      'Yes. We design thoughtful mobile experiences for both iOS and Android.',
  },
  {
    question: 'How to contact Oxaley to start the project?',
    answer:
      'Use the contact link above to get in touch and tell us a little about your project.',
  },
  {
    question: 'How much does it cost to use design services in Oxaley?',
    answer:
      'Pricing is based on each project’s scope and requirements. Contact us for a tailored estimate.',
  },
];

function SocialIcons() {
  return (
    <div className="footer-socials" aria-label="Social media">
      <span className="footer-social" aria-label="Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <circle cx="12" cy="12" r="3.5" />
          <circle className="social-dot" cx="17.5" cy="6.8" r="1" />
        </svg>
      </span>
      <span className="footer-social footer-social-x" aria-label="X">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 4.5 19 19.5M18.5 4.5l-13 15" />
          <path d="M5 4.5h4l10 15h-4z" />
        </svg>
      </span>
      <span className="footer-social" aria-label="Telegram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3.5 11.2 16.3-6.3-3.1 15-5.2-4.1-2.8 2.5.4-4.7 8.1-6-10 5.2z" />
        </svg>
      </span>
      <span className="footer-social footer-social-behance" aria-label="Behance">
        Be
      </span>
    </div>
  );
}

export default function FaqFooter() {
  return (
    <footer className="site-footer" id="contact">
      <section className="footer-faq" id="faq" aria-labelledby="faq-heading">
        <div className="footer-heading">
          <h2 id="faq-heading">
            Frequently
            <br />
            asked <span className="heading-rule" />
            <br />
            <span>questions</span>
          </h2>
          <p>
            We combine creativity and technology deliver results that not only
            meet expectations, but exceed them.
          </p>
        </div>
        <div className="footer-faq-content">
          <SocialIcons />
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary>
                  <span>{question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <div className="footer-legal">
        <p>2024 Oxaley. All Rights Reserved.</p>
        <p>
          <span>Terms &amp; Conditions</span>
          <span className="legal-divider" />
          <span>Privacy Policy</span>
        </p>
      </div>
      <div className="footer-wordmark" role="img" aria-label="Oxaley">
        <span className="footer-wordmark-o" aria-hidden="true" />
        <span aria-hidden="true">XALEY</span>
      </div>
    </footer>
  );
}
