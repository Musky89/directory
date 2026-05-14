import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import useReveal from "../hooks/useReveal.js";

export default function PageShell({ children, hero = false }) {
  useReveal();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={`flex-1 ${hero ? "" : "pt-2"}`}>{children}</main>
      <Footer />
    </div>
  );
}
