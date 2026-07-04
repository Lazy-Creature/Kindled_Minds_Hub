import "./Home.css";

type Page = "home" | "fee" | "contact" | "course";
interface HomeProps { onNavigate: (page: Page) => void; }

const learnItems = [
  { icon: "🤖", title: "Artificial Intelligence", desc: "From the basics of AI to real-world applications — students learn to think intelligently." },
  { icon: "💻", title: "Coding & Programming", desc: "Python, Scratch, Web Development & more — building real projects from day one." },
  { icon: "🧠", title: "Problem Solving & Critical Thinking", desc: "Build logical thinking and creativity through structured challenges and puzzles." },
  { icon: "📱", title: "Digital Literacy", desc: "Smart use of tools, internet & data — navigating the digital world safely and confidently." },
  { icon: "🚀", title: "Emerging Technologies", desc: "Robotics, IoT, AR/VR, Cybersecurity & more — staying ahead of the curve." },
  { icon: "⭐", title: "Future Ready Confidence", desc: "Stay ahead in the tech-driven world with skills that last a lifetime." },
];

const benefits = [
  "Stronger foundation for future careers",
  "Better academic performance",
  "Enhanced creativity & innovation",
  "More confidence with technology",
  "Early exposure = Future advantage",
  "Prepares for a rapidly changing world",
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <main className="home">
      {/* Hero */}
      <section className="home__hero">
        <div className="home__hero-inner">
          <span className="home__hero-eyebrow">⚡ Future Starts Early!</span>
          <h1 className="home__hero-title">
            <span className="gold">Kindled</span> Minds Lab<br />
            <span className="green">Empowering</span> Young Innovators
          </h1>
          <p className="home__hero-sub">
            Empowering young minds with <strong>AI, Coding & Future-Ready Skills</strong> — combined with a strong academic foundation for tomorrow's leaders.
          </p>
          <div className="home__hero-pills">
            <span className="home__hero-pill">🤖 Artificial Intelligence</span>
            <span className="home__hero-pill">💻 Coding & Programming</span>
            <span className="home__hero-pill">🌐 Web Development</span>
            <span className="home__hero-pill">🔬 Emerging Technologies</span>
          </div>
          <div className="home__hero-contact">
            📞 &nbsp;8584827190 &nbsp;/&nbsp; 9007594790
          </div>
        </div>
      </section>

      {/* What Students Learn */}
      <section className="home__learn">
        <p className="home__section-label">Curriculum</p>
        <h2 className="home__section-title">What Students Will Learn</h2>
        <div className="home__section-rule"></div>
        <div className="home__learn-grid">
          {learnItems.map((item) => (
            <div className="home__learn-card" key={item.title}>
              <span className="home__learn-icon">{item.icon}</span>
              <div>
                <p className="home__learn-card-title">{item.title}</p>
                <p className="home__learn-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="home__benefits">
        <p className="home__section-label">Why Start Early</p>
        <h2 className="home__section-title">Benefits of Learning Early</h2>
        <div className="home__section-rule"></div>
        <div className="home__benefits-grid">
          {benefits.map((b) => (
            <div className="home__benefit-item" key={b}>
              <span className="home__benefit-check">✔</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="home__features">
        <p className="home__section-label">Our Approach</p>
        <h2 className="home__section-title">What Makes Us Different</h2>
        <div className="home__section-rule"></div>
        <div className="home__features-grid">
          <div className="home__feature-card home__feature-card--games">
            <span className="home__feature-card-emoji">🎮</span>
            <h3 className="home__feature-card-title">Learning with Games & Fun!</h3>
            <p className="home__feature-card-text">
              We make learning exciting with interactive games, activities and projects. Students stay engaged while absorbing complex concepts naturally.
            </p>
          </div>
          <div className="home__feature-card home__feature-card--care">
            <span className="home__feature-card-emoji">🌟</span>
            <h3 className="home__feature-card-title">Extra Care for Early Birds!</h3>
            <p className="home__feature-card-text">
              Special attention and support to help every child grow with confidence. Small batches ensure no learner is ever left behind.
            </p>
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="home__instructors">
        <p className="home__section-label">Our Team</p>
        <h2 className="home__section-title">Meet Your Instructors</h2>
        <div className="home__section-rule"></div>
        <div className="home__instructors-grid">
          <div className="home__instructor-card">
            <div className="home__instructor-avatar">D</div>
            <p className="home__instructor-name">Dinesh Halder</p>
            <p className="home__instructor-role">Lead Instructor</p>
            <p className="home__instructor-qual">
              B.Sc & M.Sc (Electronics) — Calcutta University<br />
              MCA — Data Science Specialization
            </p>
          </div>
          <div className="home__instructor-card">
            <div className="home__instructor-avatar">P</div>
            <p className="home__instructor-name">Pallami Roy</p>
            <p className="home__instructor-role">Instructor</p>
            <p className="home__instructor-qual">
              Dedicated educator with a passion for nurturing young minds and building strong foundations.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <div className="home__mission">
        <p className="home__mission-text">
          Your Future. Our Mission. &nbsp;✦&nbsp; Learn. Build. Innovate. Succeed.
        </p>
      </div>
    </main>
  );
}
