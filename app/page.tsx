export default function Home() {
  return (
    <>
      {/* ── Top Bar ── */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <strong>Same-day estimates available</strong> for urgent glass repair
            and replacement.
          </div>
          <div>
            Serving residential &amp; commercial properties across the metro area
          </div>
        </div>
      </div>

      {/* ── Header ── */}
      <header>
        <div className="container nav">
          <a className="brand" href="#top" aria-label="ClearEdge Glass Co. home">
            <span className="brand-mark" aria-hidden="true"></span>
            <span>ClearEdge Glass Co.</span>
          </a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#why-us">Why Us</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#reviews">Reviews</a>
              </li>
              <li>
                <a href="#brand-guide">Brand Guide</a>
              </li>
            </ul>
          </nav>
          <a className="btn btn-secondary" href="tel:+15551234567">
            Call (555) 123-4567
          </a>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main id="top">
        {/* ── Hero ── */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot"></span> Licensed, insured &amp;
                safety-focused glass specialists
              </div>
              <h1 id="hero-title">
                Glass installation that looks sharp, seals right, and lasts.
              </h1>
              <p className="hero-copy">
                ClearEdge Glass Co. installs and replaces residential and
                commercial glass with precise measurements, clean workmanship,
                and responsive service from quote to final walkthrough.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#quote">
                  Get a Free Estimate
                </a>
                <a className="btn btn-outline" href="tel:+15551234567">
                  Call Now
                </a>
              </div>
              <div className="hero-proof" aria-label="Company highlights">
                <div className="proof-card">
                  <strong>24/7</strong>
                  <span>Emergency board-up &amp; glass response</span>
                </div>
                <div className="proof-card">
                  <strong>10 yr</strong>
                  <span>Workmanship warranty available</span>
                </div>
                <div className="proof-card">
                  <strong>4.9★</strong>
                  <span>Average customer rating</span>
                </div>
              </div>
            </div>

            {/* ── Quote Form ── */}
            <aside
              className="quote-card"
              id="quote"
              aria-labelledby="quote-title"
            >
              <h2 id="quote-title">Request a Glass Estimate</h2>
              <p>
                Tell us what you need. We will confirm details, schedule
                measurement, and provide a clear quote.
              </p>
              <form action="#" method="post">
                <div className="form-row">
                  <div>
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="service">Service Needed</label>
                  <select id="service" name="service" required>
                    <option value="">Select a service</option>
                    <option>Window glass replacement</option>
                    <option>Storefront glass</option>
                    <option>Shower enclosure</option>
                    <option>Mirror installation</option>
                    <option>Glass door repair</option>
                    <option>Emergency glass repair</option>
                    <option>Custom glass project</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="details">Project Details</label>
                  <textarea
                    id="details"
                    name="details"
                    placeholder="Tell us about the glass, size, location, urgency, or photos you can provide."
                  ></textarea>
                </div>
                <button className="btn btn-primary" type="submit">
                  Send Estimate Request
                </button>
                <p className="privacy-note">
                  No spam. We only use your information to respond to your
                  request.
                </p>
              </form>
            </aside>
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services">
          <div className="container">
            <div className="section-heading">
              <h2>
                Glass services for homes, storefronts, offices, and custom
                builds.
              </h2>
              <p>
                Built for high-intent customers who need a fast answer, a fair
                quote, and confidence that the installation will be done right.
              </p>
            </div>

            <div className="services-grid">
              <article className="service-card">
                <div className="icon">01</div>
                <h3>Residential Window Glass</h3>
                <p>
                  Replace cracked, fogged, chipped, or inefficient glass panes
                  while preserving your home&apos;s comfort and curb appeal.
                </p>
              </article>
              <article className="service-card">
                <div className="icon">02</div>
                <h3>Storefront &amp; Commercial Glass</h3>
                <p>
                  Professional glass installation and replacement for
                  storefronts, offices, tenant improvements, and business
                  entrances.
                </p>
              </article>
              <article className="service-card">
                <div className="icon">03</div>
                <h3>Shower Doors &amp; Enclosures</h3>
                <p>
                  Frameless and framed glass shower solutions measured for a
                  watertight fit and a polished, modern finish.
                </p>
              </article>
              <article className="service-card">
                <div className="icon">04</div>
                <h3>Mirrors &amp; Interior Glass</h3>
                <p>
                  Custom mirrors, glass shelves, tabletops, partitions, cabinet
                  glass, and specialty interior glass pieces.
                </p>
              </article>
              <article className="service-card">
                <div className="icon">05</div>
                <h3>Glass Doors &amp; Patio Doors</h3>
                <p>
                  Repair, replace, and upgrade glass doors for safer access,
                  better seals, smoother operation, and cleaner views.
                </p>
              </article>
              <article className="service-card">
                <div className="icon">06</div>
                <h3>Emergency Glass Repair</h3>
                <p>
                  Urgent board-up, measurement, replacement coordination, and
                  glass repair support for broken windows and doors.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Why Us ── */}
        <section id="why-us">
          <div className="container split">
            <div
              className="image-panel"
              role="img"
              aria-label="Modern home with large glass windows"
            >
              <div className="image-badge">
                <strong>Precision matters.</strong>
                <span>
                  Glass must be measured, handled, sealed, and finished by
                  professionals who respect the details.
                </span>
              </div>
            </div>
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot"></span> Why property owners choose
                ClearEdge
              </div>
              <h2>Clear quotes. Clean installs. Safer glass solutions.</h2>
              <p className="hero-copy">
                The best glass companies do more than swap panes. They protect
                the property, communicate clearly, recommend the right glass for
                the job, and leave the space cleaner than they found it.
              </p>
              <ul className="feature-list">
                <li>
                  <span className="check">✓</span>
                  <span>
                    <strong>Accurate measurement:</strong> We verify dimensions,
                    hardware, thickness, and edge conditions before ordering.
                  </span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>
                    <strong>Project-specific glass:</strong> Tempered, laminated,
                    insulated, low-e, decorative, and custom options when
                    appropriate.
                  </span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>
                    <strong>Professional jobsite care:</strong> Protective
                    coverings, careful removal, safe disposal, and final cleanup.
                  </span>
                </li>
                <li>
                  <span className="check">✓</span>
                  <span>
                    <strong>Transparent communication:</strong> Clear timeline,
                    quote, warranty options, and install expectations before work
                    begins.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="process" id="process">
          <div className="container">
            <div className="section-heading">
              <h2>
                A simple process from broken glass to finished install.
              </h2>
              <p>
                Every step is designed to reduce stress, prevent surprises, and
                get your property secure and looking right again.
              </p>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <div className="step-num">1</div>
                <h3>Request</h3>
                <p>
                  Call or send the form with service type, location, timing, and
                  basic project details.
                </p>
              </article>
              <article className="step-card">
                <div className="step-num">2</div>
                <h3>Measure</h3>
                <p>
                  We inspect the opening, glass type, frame condition, hardware,
                  safety needs, and access.
                </p>
              </article>
              <article className="step-card">
                <div className="step-num">3</div>
                <h3>Quote</h3>
                <p>
                  You receive a clear estimate with scope, materials, timeline,
                  and any recommended upgrades.
                </p>
              </article>
              <article className="step-card">
                <div className="step-num">4</div>
                <h3>Install</h3>
                <p>
                  Our team removes old glass, installs the new piece, seals it
                  properly, and cleans the area.
                </p>
              </article>
            </div>

            <div className="trust-row" aria-label="Trust signals">
              <div className="trust-pill">Licensed &amp; Insured</div>
              <div className="trust-pill">Workmanship Warranty</div>
              <div className="trust-pill">Emergency Response</div>
              <div className="trust-pill">Residential + Commercial</div>
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section id="reviews">
          <div className="container">
            <div className="section-heading">
              <h2>
                Built on the trust signals customers look for before calling.
              </h2>
              <p>
                Use real customer reviews here once available. These placeholders
                show the recommended structure.
              </p>
            </div>

            <div className="testimonials-grid">
              <article className="testimonial">
                <div className="stars">★★★★★</div>
                <h3>&ldquo;Fast, professional, and spotless.&rdquo;</h3>
                <p>
                  They measured our fogged window glass, explained the options,
                  and completed the install without leaving a mess.
                </p>
                <div className="name">Residential Customer</div>
              </article>
              <article className="testimonial">
                <div className="stars">★★★★★</div>
                <h3>&ldquo;Our storefront looks brand new.&rdquo;</h3>
                <p>
                  Clear quote, good communication, and the crew worked around our
                  business hours so we could stay open.
                </p>
                <div className="name">Commercial Customer</div>
              </article>
              <article className="testimonial">
                <div className="stars">★★★★★</div>
                <h3>&ldquo;They handled an emergency calmly.&rdquo;</h3>
                <p>
                  After a broken door panel, they secured the property quickly
                  and coordinated replacement glass right away.
                </p>
                <div className="name">Property Manager</div>
              </article>
            </div>
          </div>
        </section>

        {/* ── CTA Band ── */}
        <section className="cta-band" aria-labelledby="cta-title">
          <div className="container cta-inner">
            <div>
              <h2 id="cta-title">Need glass installed or replaced?</h2>
              <p>
                Get a clear estimate from a professional glass team that values
                safety, clean workmanship, and responsive service.
              </p>
            </div>
            <a className="btn btn-secondary" href="#quote">
              Start Your Estimate
            </a>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq">
          <div className="container faq-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot"></span> Common questions
              </div>
              <h2>Answers before you book.</h2>
              <p className="hero-copy">
                Strong local-service pages answer practical questions directly,
                especially around timing, estimates, safety, and service
                coverage.
              </p>
            </div>
            <div>
              <details>
                <summary>How fast can you replace broken glass?</summary>
                <p>
                  Emergency board-up may be available the same day. Final
                  replacement timing depends on glass type, size, fabrication,
                  and availability.
                </p>
              </details>
              <details>
                <summary>
                  Do you work with both homes and businesses?
                </summary>
                <p>
                  Yes. The service mix covers residential windows, shower doors,
                  mirrors, glass doors, storefront glass, office glass, and
                  commercial repairs.
                </p>
              </details>
              <details>
                <summary>Can you match my existing glass?</summary>
                <p>
                  In many cases, yes. We evaluate thickness, tint, insulation,
                  safety requirements, texture, and frame condition before
                  ordering.
                </p>
              </details>
              <details>
                <summary>Do you provide free estimates?</summary>
                <p>
                  Yes. Basic estimates are free, and projects requiring precise
                  fabrication may need an on-site measurement before the final
                  quote.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* ── Brand Guide ── */}
        <section className="brand-guide" id="brand-guide">
          <div className="container">
            <div className="section-heading">
              <h2>Embedded Brand Guide for ClearEdge Glass Co.</h2>
              <p>
                This brand system is included directly in the homepage so the
                business has a clear creative foundation from day one.
              </p>
            </div>

            <div className="brand-grid">
              <article className="brand-card">
                <h3>Positioning</h3>
                <p>
                  <strong>ClearEdge Glass Co.</strong> is a precise, dependable
                  glass installation partner for homeowners, contractors,
                  storefronts, and property managers who need clean results and
                  clear communication.
                </p>
              </article>
              <article className="brand-card">
                <h3>Voice &amp; Messaging</h3>
                <p>
                  Use direct, calm, confidence-building language. Emphasize
                  safety, clarity, craftsmanship, accurate measurement,
                  responsive service, and clean installation.
                </p>
              </article>
              <article className="brand-card">
                <h3>Visual Style</h3>
                <p>
                  Modern architectural, bright, clean, premium but approachable.
                  Use glass-like gradients, subtle borders, crisp shadows, and
                  uncluttered layouts.
                </p>
              </article>
              <article className="brand-card">
                <h3>Color System</h3>
                <p>
                  Deep navy builds trust, aqua communicates clarity and glass,
                  ice backgrounds keep the page bright, and amber is reserved for
                  emergency messaging.
                </p>
                <div
                  className="color-swatches"
                  aria-label="Brand color swatches"
                >
                  <div className="swatch" style={{ background: "#0B1F33" }}>
                    #0B1F33
                  </div>
                  <div className="swatch" style={{ background: "#21B6C7" }}>
                    #21B6C7
                  </div>
                  <div
                    className="swatch light"
                    style={{ background: "#DDF7FF" }}
                  >
                    #DDF7FF
                  </div>
                  <div
                    className="swatch light"
                    style={{ background: "#F8FCFD" }}
                  >
                    #F8FCFD
                  </div>
                  <div className="swatch" style={{ background: "#17212B" }}>
                    #17212B
                  </div>
                  <div className="swatch" style={{ background: "#F5A524" }}>
                    #F5A524
                  </div>
                </div>
              </article>
              <article className="brand-card">
                <h3>Logo Guidance</h3>
                <p>
                  Use a clean wordmark with a layered glass-pane symbol. Keep
                  generous spacing. Avoid heavy bevel effects, cluttered
                  reflections, or overly industrial textures.
                </p>
              </article>
              <article className="brand-card">
                <h3>CTA System</h3>
                <p>
                  Primary CTA: &ldquo;Get a Free Estimate.&rdquo; Emergency CTA:
                  &ldquo;Call Now.&rdquo; Repeat CTAs after core sections so
                  mobile and ad visitors never have to hunt for the next step.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer>
        <div className="container footer-grid">
          <div>
            <a
              className="brand footer-brand"
              href="#top"
            >
              <span className="brand-mark" aria-hidden="true"></span>
              <span>ClearEdge Glass Co.</span>
            </a>
            <p>
              Residential and commercial glass installation, repair, and
              replacement with clear communication and clean workmanship.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li>Window Glass</li>
              <li>Storefront Glass</li>
              <li>Shower Enclosures</li>
              <li>Mirrors</li>
              <li>Emergency Repair</li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href="tel:+15551234567">(555) 123-4567</a>
              </li>
              <li>
                <a href="mailto:hello@clearedgeglass.com">
                  hello@clearedgeglass.com
                </a>
              </li>
              <li>Mon–Sat: 8 AM–6 PM</li>
              <li>Emergency service available</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* ── Mobile Call Button ── */}
      <a className="mobile-call" href="tel:+15551234567">
        Call Now: (555) 123-4567
      </a>
    </>
  );
}
