const steps = [
  {
    title: "Registration",
    desc: "Sign up with basic details and create your applicant profile on the LPU Online portal.",
  },
  {
    title: "Online Application Form",
    desc: "Fill the online application form with academic details and upload required documents.",
  },
  {
    title: "Student Registration & Fee Submission",
    desc: "Complete registration and pay your semester fee to confirm your seat.",
  },
];

const AdmissionProcess = () => {
  return (
    <section className="bg-section-light py-14">
      <div className="container-page">
        <h2 className="mb-10 text-center text-2xl font-bold text-foreground sm:text-3xl">
          Admission Process
        </h2>

        <div className="rounded-xl border border-border bg-background p-6 shadow-card sm:p-10">
          <div className="grid gap-8 md:grid-cols-3 md:gap-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <div className="mb-4 flex flex-col items-center">
                  <h3 className="mb-3 text-sm font-bold text-foreground">
                    {s.title}
                  </h3>
                  <div className="relative w-full">
                    {/* Line */}
                    <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-primary/30 md:block" />
                    {i === 0 && <div className="absolute left-1/2 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-background md:block" />}
                    {i === 2 && <div className="absolute left-0 right-1/2 top-1/2 hidden h-0.5 -translate-y-1/2 bg-background md:block" />}
                    <div className="relative mx-auto flex h-5 w-5 items-center justify-center rounded-full border-4 border-primary bg-background" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;
