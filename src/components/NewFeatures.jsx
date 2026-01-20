import { CTAButton } from './CTAButton'


export default function NewFeatures() {
  const features = [
    {
      title: "Milky Way V3.0 Is Here",
      desc: "Experience the next evolution of Milky Way with Version 3.0 — refined gameplay, updated visuals, and a smoother entertainment experience built for modern players.",
      icon: "./src/assets/features/a.png",
    },
    {
      title: "Classic Features, Enhanced",
      desc: "All the features players love remain intact, including unlimited promotions, eye-catching design, and fast, responsive gameplay — now improved for Season 3.",
      icon: "./src/assets/features/b.png",
    },
    {
      title: "Brand-New Games Added",
      desc: "Season 3 introduces exciting new titles like Skeleton Dance 3D, 5 Deluxe, and Kingdom of Atlantis, expanding the Milky Way game universe.",
      icon: "./src/assets/features/c.png",

    },
    {
      title: "Upgraded Fan Favorites",
      desc: "Existing games such as Hexa Keno, Life of Luxury, and Crab King have received exciting updates to deliver smoother play and enhanced visuals.",
      icon: "./src/assets/features/d.png",

    },
    {
      title: "All-New Milky Link Jackpots",
      desc: "Trigger jackpot bonus opportunities in the new Milky Link games, designed for high-speed action and thrilling bonus moments.",
      icon: "./src/assets/features/e.png",

    },
  ];

  return (
    <section className="w-full bg-default py-24 overflow-x-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 flex flex-col items-center gap-16">

        {/* Header */}
        <div className="flex flex-col items-center gap-6 max-w-3xl text-center">
          <p className="text-yellow-400 uppercase text-sm">
            What’s New in Milky Way
          </p>
          <h2 className="text-white text-4xl lg:text-5xl font-bold uppercase">
            Season 3. Bigger. Faster. Better.
          </h2>
          <p className="text-white text-base lg:text-lg">
            Milky Way Version 3.0 introduces new games, enhanced favorites, and
            upgraded performance across modern devices.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="w-full flex flex-col gap-12">

          {/* Row 1 – 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.slice(0, 3).map((feature, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-6 p-6 text-center rounded-xl bg-transparent"
              >
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-16 h-16 object-contain"
                />
                <h3 className="text-white text-xl font-bold uppercase">
                  {feature.title}
                </h3>
                <p className="text-white text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Row 2 – 2 cards centered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {features.slice(3).map((feature, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-6 p-6 text-center  rounded-xl bg-transparent"
              >
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-16 h-16 object-contain"
                />
                <h3 className="text-white text-xl font-bold uppercase">
                  {feature.title}
                </h3>
                <p className="text-white text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

        </div>


            {/* CTA */}
            <div className="mt-20 flex flex-wrap justify-center gap-6">
              <CTAButton label="Facebook Page" variant="primary" />
              <CTAButton label="Join The Milky Way" variant="secondary" />
            </div>

      </div>

    </section>
  );
}
