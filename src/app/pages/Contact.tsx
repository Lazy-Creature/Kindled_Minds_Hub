import "./Contact.css";

export default function Contact() {
  return (
    <main className="contact">
      <div className="contact__header">
        <span className="contact__header-eyebrow">
          Get in Touch
        </span>
        <h1 className="contact__header-title">Contact Us</h1>
        <p className="contact__header-sub">
          We would love to hear from you. Reach out through any
          of the channels below.
        </p>
      </div>

      <div className="contact__body">
        {/* Info cards */}
        <div className="contact__info-grid">
          <div className="contact__info-card contact__info-card--phone">
            <span className="contact__info-icon">📞</span>
            <p className="contact__info-label">Phone</p>
            <p className="contact__info-value">8584827190</p>
            <p className="contact__info-value">9007594790</p>
            <p className="contact__info-note">
              Call or WhatsApp anytime
            </p>
          </div>
          <div className="contact__info-card contact__info-card--address">
            <span className="contact__info-icon">📍</span>
            <p className="contact__info-label">Location</p>
            <p className="contact__info-value">
              Kindled Minds Lab
            </p>
            <p className="contact__info-note">
              Madhyamgram, West Bengal, India
            </p>
          </div>
    

          <div className="contact__info-card contact__info-card--hours">
            <span className="contact__info-icon">⏰</span>
            <p className="contact__info-label">Admissions</p>
            <p className="contact__info-value">Limited Seats</p>
            <p className="contact__info-note">
              Enroll today — batches fill fast!
            </p>
          </div>
        </div>

        {/* Instructors */}
        <div className="contact__instructors">
          <div className="contact__instructor">
            <div className="contact__instructor-avatar">D</div>
            <div>
              <p className="contact__instructor-name">
                Dinesh Halder
              </p>
              <p className="contact__instructor-role">
                Lead Instructor
              </p>
              <p className="contact__instructor-qual">
                B.Sc & M.Sc (Electronics) — Calcutta University
                <br />
                MCA — Data Science Specialization
              </p>
            </div>
          </div>
          <div className="contact__instructor">
            <div className="contact__instructor-avatar">P</div>
            <div>
              <p className="contact__instructor-name">
                Pallami Roy
              </p>
              <p className="contact__instructor-role">
                Instructor
              </p>
              <p className="contact__instructor-qual">
                Dedicated educator committed to nurturing young
                minds with care, patience, and expertise.
              </p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="contact__mission">
          <p className="contact__mission-text">
            Your Future. Our Mission.
          </p>
          <p className="contact__mission-sub">
            Learn. Build. Innovate. Succeed. — Nurturing Curious
            Minds. Building Tomorrow's Innovators.
          </p>
        </div>
      </div>
    </main>
  );
}