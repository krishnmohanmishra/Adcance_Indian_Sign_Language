import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [page, setPage] = useState("home");

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div style={{ background: "#030b14", minHeight: "100vh" }}>
      <Nav page={page} setPage={setPage} />

      <main>
        {page === "home"  && <HomePageee />}
        {page === "about" && <AboutPage />}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}
