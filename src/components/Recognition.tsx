const logos = [
  { name: "NIRF", img: "/lpuonline/NIRF.png" },
  { name: "UGC", img: "/lpuonline/UGC.png" },
  { name: "WES", img: "/lpuonline/world_education.jpg" },
  { name: "AICTE", img: "/lpuonline/AICTE.png" },
  { name: "Outlook", img: "/lpuonline/outlook_ranking.png" },
];

const Recognition = () => {
  return (
    <section className="bg-section-blue py-14">
      <div className="container-page text-center">
        <h2 className="text-2xl font-bold tracking-wide text-foreground sm:text-3xl">
          LOVELY PROFESSIONAL UNIVERSITY ONLINE
        </h2>

        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          India's top-ranked, fastest-growing private university in India
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex h-24 items-center justify-center rounded-lg bg-background shadow-card p-4"
            >
              <img
                src={logo.img}
                alt={logo.name}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Recognition;