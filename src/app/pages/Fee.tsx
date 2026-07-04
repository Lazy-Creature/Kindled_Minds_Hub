import "./Fee.css";

const div1Fees = [
  {
    segment: "Segment 1",
    name: "Foundation Builders",
    classes: "Class 1 – 4",
    price: "₹799",
    tenure: "1 year",
    sixMonthPrice: "₹5,000",
    twelveMonthPrice: "₹9,600",
  },
  {
    segment: "Segment 2",
    name: "Tech Explorers",
    classes: "Class 5 – 8",
    price: "₹999",
    tenure: "1 year",
    sixMonthPrice: "₹5,000",
    twelveMonthPrice: "₹8,000",
  },
  {
    segment: "Segment 3",
    name: "Innovators & Leaders",
    classes: "Class 9 – 12",
    price: "₹1,199",
    tenure: "1 year",
    sixMonthPrice: "₹5,000",
    twelveMonthPrice:
      "₹7,000",
  },
];

const div2Fees = [
  {
    segment: "Academic",
    name: "Computer — Theory & Practical",
    classes: "Class 6 – 12 (All Boards)",
    price: "₹1500",
    tenure: "per month · as per syllabus",
  },
];

const perks = [
  {
    icon: "📝",
    label: "Free Assessment",
    desc: "Initial skill assessment at no extra cost.",
  },
  {
    icon: "📚",
    label: "Study Material",
    desc: "Comprehensive notes and project guides included.",
  },
 
  {
    icon: "👥",
    label: "Small Batches",
    desc: "Maximum 10–12 students per batch for focused attention.",
  },
];

export default function Fee() {
  return (
    <main className="fee">
      <div className="fee__header">
        <span className="fee__header-eyebrow">
          Transparent Pricing
        </span>
        <h1 className="fee__header-title">Fee Structure</h1>
        <p className="fee__header-sub">
          Simple, affordable monthly fees — no hidden charges.
        </p>
      </div>

      <div className="fee__body">
        {/* Division 1 */}
        <h2 className="fee__division-title">
          Division 1 — Skill Development
        </h2>

        <div className="fee__cards">
          {div1Fees.map((f) => (
            <div className="fee__card" key={f.name}>
              <p className="fee__card-segment">{f.segment}</p>
              <p className="fee__card-name">{f.name}</p>
              <p className="fee__card-class">{f.classes}</p>

              <p className="fee__card-price">
                {f.price} <span>/ month</span>
              </p>

              <div className="fee__package-prices">
                <p>
                  <strong>6 Months:</strong> {f.sixMonthPrice}
                </p>
                <p>
                  <strong>12 Months:</strong>{" "}
                  {f.twelveMonthPrice}
                </p>
              </div>

              <p className="fee__card-tenure">{f.tenure}</p>
            </div>
          ))}
        </div>

        {/* Division 2 */}
        <h2 className="fee__division-title">
          Division 2 — Academic Batches
        </h2>

        <div
          className="fee__cards"
          style={{ marginBottom: "2rem" }}
        >
          {div2Fees.map((f) => (
            <div className="fee__card" key={f.name}>
              <p className="fee__card-segment">{f.segment}</p>
              <p className="fee__card-name">{f.name}</p>
              <p className="fee__card-class">{f.classes}</p>
              <p className="fee__card-price">
                {f.price} <span>/ month</span>
              </p>
              <p className="fee__card-tenure">{f.tenure}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="fee__note">
          <p className="fee__note-title">📌 Important Notes</p>
          <p>
            Fees are payable monthly in advance. No
            extra registration fee.
            Sibling discounts and early-bird offers available —
            contact us for details. Limited seats per batch —
            admission is confirmed only after fee payment.
          </p>
        </div>

        {/* Perks */}
        <div className="fee__perks">
          {perks.map((p) => (
            <div className="fee__perk" key={p.label}>
              <span className="fee__perk-icon">{p.icon}</span>
              <div>
                <span className="fee__perk-label">
                  {p.label}
                </span>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}