import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Fee from "./pages/Fee";
import Contact from "./pages/Contact";
import CourseDetail from "./pages/CourseDetail";

type Page = "home" | "fee" | "contact" | "course";

export default function App() {
  const [activePage, setActivePage] = useState<Page>("home");

  const navigate = (page: Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Navbar activePage={activePage} onNavigate={navigate} />
      <div style={{ flex: 1 }}>
        {activePage === "home" && <Home onNavigate={navigate} />}
        {activePage === "fee" && <Fee />}
        {activePage === "contact" && <Contact />}
        {activePage === "course" && <CourseDetail />}
      </div>
      <Footer />
    </div>
  );
}
