import Link from 'next/link';

export function CtaBand() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="cta">
          <div>
            <h2>Bring us the sample, the field, or the problem.</h2>
            <p>Tell us what you need tested, grown or advised on, and the right company will come back to you.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-light" href="/contact?topic=lab">Request a lab service</Link>
            <Link className="btn btn-outline-light" href="/contact?topic=farm">Talk to Pulsecrest</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
