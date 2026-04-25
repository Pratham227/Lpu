import { GraduationCap, Monitor, Users } from "lucide-react";
import { useEnquiry } from "./EnquiryContext";

const features = [
  {
    icon: GraduationCap,
    title: "Learning Pedagogy",
    desc: "Industry-aligned curriculum designed by experts for real-world readiness and career growth.",
  },
  {
    icon: Monitor,
    title: "Online Examinations",
    desc: "Take exams from anywhere with proctored online assessments, secure and flexible.",
  },
  {
    icon: Users,
    title: "Major Mentorship With Academic Advisors",
    desc: "One-on-one guidance from experienced academic mentors throughout your learning journey.",
  },
];

const WhyChoose = () => {
  const { open } = useEnquiry();

  return (
    <section className="bg-background py-14">
      <div className="container-page">
        <div className="mb-10 text-center">
          <img
            src="/lpuonline/lpulogo.png"
            alt="LPU Online Logo"
            className="mx-auto mb-3 h-12 w-32 object-contain"
          />
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            Reasons to pursue Online Program from LPU Online
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {/* Highlighted orange card */}
          <div className="rounded-xl bg-primary p-6 text-primary-foreground shadow-card">
            <ul className="space-y-3 text-sm">
              <li>• Accredited along with promising future, prominent against UGC innovation feature</li>
              <li>• Industry-relevant curriculum designed by experts</li>
              <li>• Personalized mentorship at executive guidance</li>
              <li>• Placement assistance for full programme & placement</li>
            </ul>
          </div>

          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-xl border border-border bg-background p-6 shadow-card transition-all hover:shadow-card-hover"
            >
              <f.icon className="mb-4 h-8 w-8 text-foreground" />
              <h3 className="mb-2 text-base font-bold text-foreground">{f.title}</h3>
              <p className="mb-5 flex-1 text-xs text-muted-foreground">{f.desc}</p>
              <button onClick={open} className="btn-primary-cta w-full text-xs">
                Know More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
