import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-name">💡 Kindled Minds Lab</span>
          <span className="footer__brand-tag">Nurturing Curious Minds. Building Tomorrow's Innovators.</span>
        </div>
        <div className="footer__right">
          <p className="footer__copy">&copy; {new Date().getFullYear()} Kindled Minds Lab. All rights reserved.</p>
          <p className="footer__mission">Learn. Build. Innovate. Succeed.</p>
        </div>
      </div>
    </footer>
  );
}
