import { useEffect, useState } from "react";
import { useEnquiry } from "./EnquiryContext";

const Header = () => {
  const { open } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-background transition-shadow ${
        scrolled ? "shadow-card" : "border-b border-border"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        {/* Logo Placeholder */}
        {/* Logo */}
        <img
          src="/lpuonline/lpulogo.png"
          alt="LPU Logo"
          className="h-10 w-auto object-contain"
        />

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={open}
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-primary bg-background px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            Enquire Now
          </button>
          <a
            href="tel:+919082607739"
            className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-4 py-2 text-sm font-semibold text-[#112b5c] shadow-sm transition-all hover:bg-orange-50 hover:-translate-y-0.5"
          >
            <span className="text-base">📞</span>
             +91 7400489387
          </a>  
        </div>
      </div>
    </header>
  );
};

export default Header;
