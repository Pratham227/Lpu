import { useState } from "react";
import { useEnquiry } from "./EnquiryContext";

type Program = {
  name: string;
  type: "Master" | "Bachelor";
  eligibility: string;
  duration: string;
  fees: string;
  image: string;
};

const programs: Program[] = [
  {
    name: "Online MBA",
    type: "Master",
    eligibility: "Graduation in any discipline",
    duration: "2 Years (4 Semesters)",
    fees: "₹1,40,000 Onwards",
    image: "/lpuonline/img7.png",
  },
  {
    name: "Online M.Com",
    type: "Master",
    eligibility: "Graduation in any discipline",
    duration: "2 Years (4 Semesters)",
    fees: "₹62,000 Onwards",
    image: "/lpuonline/img1.png",
  },
  {
    name: "Online MCA",
    type: "Master",
    eligibility: "Graduation with Mathematics",
    duration: "2 Years (4 Semesters)",
    fees: "₹1,40,000 Onwards",
    image: "/lpuonline/img3.png",
  },
  {
    name: "Online MA",
    type: "Master",
    eligibility: "Graduation in any discipline",
    duration: "2 Years (4 Semesters)",
    fees: "₹62,000 Onwards",
    image: "/lpuonline/img4.png",
  },
  {
    name: "Online M.Sc (Mathematics)",
    type: "Master",
    eligibility: "Graduation with Mathematics",
    duration: "2 Years (4 Semesters)",
    fees: "₹62,000 Onwards",
    image: "/lpuonline/img6.png",
  },
  {
    name: "Online BBA",
    type: "Bachelor",
    eligibility: "10+2 in any stream",
    duration: "3 Years (6 Semesters)",
    fees: "₹1,12,000 Onwards",
    image: "/lpuonline/img7.png",
  },
  {
    name: "Online BA",
    type: "Bachelor",
    eligibility: "10+2 in any stream",
    duration: "3 Years (6 Semesters)",
    fees: "₹62,000 Onwards",
    image: "/lpuonline/img1.png",
  },
];

const tabs = ["All Courses", "PG Courses", "UG Courses"] as const;

const Programs = () => {
  const { open } = useEnquiry();
  const [active, setActive] = useState<(typeof tabs)[number]>("All Courses");

  const filtered = programs.filter((p) => {
    if (active === "All Courses") return true;
    if (active === "PG Courses") return p.type === "Master";
    return p.type === "Bachelor";
  });

  return (
    <section className="bg-background py-14">
      <div className="container-page">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Online Master's & Bachelor's Program
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Industry-aligned, future-ready degrees built for working professionals
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-md px-5 py-2 text-sm font-semibold transition-all ${
                active === t
                  ? "bg-primary text-primary-foreground shadow-button"
                  : "bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.name}
              className="overflow-hidden rounded-xl border border-border bg-background shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />

                <span className="absolute right-3 top-3 rounded-md bg-primary px-2 py-1 text-[10px] font-bold uppercase text-primary-foreground">
                  Apply Now
                </span>

                <h3 className="absolute bottom-3 left-4 text-lg font-bold text-white drop-shadow">
                  {p.name}
                </h3>
              </div>

              <div className="space-y-2 p-5 text-sm">
                <p>
                  <span className="font-semibold">Eligibility: </span>
                  <span className="text-muted-foreground">{p.eligibility}</span>
                </p>

                <p>
                  <span className="font-semibold">Duration: </span>
                  <span className="text-muted-foreground">{p.duration}</span>
                </p>

                <p>
                  <span className="font-semibold">Fees: </span>
                  <span className="text-primary font-semibold">{p.fees}</span>
                </p>

                <button onClick={open} className="btn-primary-cta mt-3 w-full">
                  Apply Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
