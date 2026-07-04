import "./CourseDetail.css";

const segments = [
  {
    label: "Segment 1",
    classes: "Class 1–4",
    tenure: "12 Months Tenure",
    name: "Foundation Builders",
    tagline: "Strong academic foundation with early exposure to technology.",
    topics: [
      "Academic Computer",
      "Basic Computer Skills",
      "Introduction to New Technologies (AI and more)",
      "Logical Thinking",
      "Memory & Concentration",
      "Creative Activities",
      "Personality Development",
    ],
  },
  {
    label: "Segment 2",
    classes: "Class 5–8",
    tenure: "12 Months Tenure",
    name: "Tech Explorers",
    tagline: "Build tech skills and confidence for the future.",
    topics: [
      "Introduction to AI",
      "Basics of Machine Learning",
      "Coding Fundamentals",
      "Internet & Cyber Awareness",
      "Hands-on Projects & Activities",
    ],
  },
  {
    label: "Segment 3",
    classes: "Class 9–12",
    tenure: "12 Months Tenure",
    name: "Innovators & Leaders",
    tagline: "Develop advanced skills and get career guidance to lead the future.",
    topics: [
      "Advanced Programming",
      "AI & Machine Learning",
      "Web & App Development",
      "Data Science Basics",
      "Real-world Projects",
      "Career Guidance",
    ],
  },
];

const academicFeatures = [
  "Computer for Class 6 to 12",
  "All Boards – CBSE, ICSE, WB Board & Others",
  "Syllabus Wise Theory with Practical",
  "Regular Tests & Practical Assessments",
  "Small Batches",
  "Individual Attention",
];

const whyChoose = [
  { icon: "🏅", label: "Expert Guidance" },
  { icon: "🛠️", label: "Practical Learning" },
  { icon: "🚀", label: "Future-Ready Skills" },
  { icon: "🌱", label: "Personal Growth" },
  { icon: "💪", label: "Confidence Building" },
  { icon: "🎯", label: "Career Guidance" },
];

export default function CourseDetail() {
  return (
    <main className="course">
      <div className="course__header">
        <span className="course__header-eyebrow">Complete Learning Journey — Class 1 to 12</span>
        <h1 className="course__header-title">Shape Today, Succeed Tomorrow!</h1>
        <p className="course__header-sub">
          Future-ready skills. Practical learning. Strong foundation for a successful tomorrow.
        </p>
      </div>

      <div className="course__body">
        {/* Division 1 */}
        <div className="course__division">
          <div className="course__division-banner course__division-banner--blue">
            <span className="course__division-tag">Division 1</span>
            <h2 className="course__division-title">Skill Development</h2>
          </div>
          <p className="course__division-sub">
            Future-ready skills. Practical learning. Strong foundation for a successful tomorrow.
          </p>
          <div className="course__segments">
            {segments.map((seg) => (
              <div className="course__segment" key={seg.label}>
                <div className="course__segment-sidebar">
                  <span className="course__segment-label">{seg.label}</span>
                  <span className="course__segment-class">{seg.classes}</span>
                  <span className="course__segment-tenure">{seg.tenure}</span>
                </div>
                <div className="course__segment-content">
                  <p className="course__segment-name">{seg.name}</p>
                  <p className="course__segment-tagline">{seg.tagline}</p>
                  <ul className="course__segment-list">
                    {seg.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Division 2 */}
        <div className="course__division course__division--green">
          <div className="course__division-banner course__division-banner--green">
            <span className="course__division-tag">Division 2</span>
            <h2 className="course__division-title">Academic Batches</h2>
          </div>
          <p className="course__division-sub" style={{ background: "#0a3a20" }}>
            Strong Concepts. Better Practice. Brighter Future. &nbsp;—&nbsp; Class 6 to 12, Computer for All Boards.
          </p>
          <div className="course__academic">
            <div className="course__academic-features">
              {academicFeatures.map((f) => (
                <div className="course__academic-feat" key={f}>{f}</div>
              ))}
            </div>
          </div>
          <div style={{ background: "#f4f9f6", borderTop: "1px solid #cde8d8", padding: "1.25rem 2rem" }}>
            <p style={{ margin: 0, fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "#0a3a20" }}>
              Build Concepts. Score Better. Perform Best.
            </p>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.85rem", color: "#4a7a5a" }}>
              Strong academic foundation today for a successful tomorrow. Comprehensive learning of Computer from Class 6 to 12 with complete theory and hands-on practical.
            </p>
          </div>
        </div>

        {/* Why Choose */}
        <div className="course__why">
          <h3 className="course__why-title">Why Choose This Program?</h3>
          <div className="course__why-grid">
            {whyChoose.map((item) => (
              <div className="course__why-item" key={item.label}>
                <span className="course__why-icon">{item.icon}</span>
                <span className="course__why-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
