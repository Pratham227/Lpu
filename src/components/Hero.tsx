import { useEnquiry } from "./EnquiryContext";

const badges = ["UGC", "AICTE", "NAAC A++", "WES", "QS World", "NIRF", "AIU"];

const Hero = () => {
  const { open } = useEnquiry();

  return (
    <section className="bg-background">
      <div className="container-page grid gap-10 py-10 md:grid-cols-2 md:items-center md:py-16">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            LPU Online Degree Programmes
          </h1>

          <div className="flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold text-primary"
              >
                {b}
              </span>
            ))}
          </div>

          <p className="text-sm text-muted-foreground sm:text-base">
            UGC-entitled online degrees with global recognition. Learn from India's top-ranked university from anywhere.
          </p>

          <div className="flex flex-wrap gap-3">
            <button onClick={open} className="btn-primary-cta">
              Download Brochure
            </button>
            <button onClick={open} className="btn-primary-cta bg-foreground hover:bg-foreground/90" style={{ boxShadow: "none" }}>
              Apply Now
            </button>
          </div>

          <p className="text-sm font-semibold text-primary">
            Admissions Closing in 5 Days
          </p>
        </div>

        {/* Hero Image Placeholder */}
        {/* Hero Image */}
        <img
          src="/lpuonline/lpu-uni.jpg"
          alt="LPU Hero"
          className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
        />
      </div>
    </section>
  );
};

export default Hero;
