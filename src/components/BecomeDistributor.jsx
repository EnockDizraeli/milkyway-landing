export default function BecomeDistributor() {
  return (
    <section className="relative w-full bg-default py-24 overflow-hidden">
      
      {/* Background Glow SVG */}
      <div className="
  absolute
  bottom-[-8rem] right-[-6rem]
  w-[420px]
  z-0
  pointer-events-none
  max-md:bottom-[-4rem]
  max-md:right-[-3rem]
  max-md:w-[280px]
  max-md:opacity-70
">
        <img src="/src/assets/glow one.png"/>
      </div>

      {/* Background Genie Image */}
      <div className="absolute inset-0 flex justify-center items-center z-0 pointer-events-none">
        <img
          src="./src/assets/genie.png"
          alt="Milky Way Distributor"
          className="w-full max-w-xl h-auto object-contain opacity-90"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 flex flex-col gap-20">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-4">
            <p className="text-yellow-400 uppercase text-sm">
              Become a Distributor
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-white text-4xl lg:text-5xl font-bold uppercase">
              Become a Milky Way Distributor
            </h2>
            <p className="text-white text-base">
              Milky Way operates through a multi-level distributor network that
              delivers access to fish games, reels, keno, and more. Distributors
              manage points, stores, and player access while Milky Way focuses on
              platform integrity and software development.
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Apply as a Distributor",
              description:
                "To join the Milky Way distribution network, distributors must meet the minimum order requirement. A starting commitment of $5,000 is required."
            },
            {
              title: "Receive Points & System Access",
              description:
                "Gain access to the Milky Way system, manage points, and operate within a professional gaming platform."
            },
            {
              title: "Manage Stores & Players",
              description:
                "Distributors sell points to stores, and stores provide access to individual players. Demo accounts are not available."
            },
            {
              title: "Operate Within Platform Standards",
              description:
                "All distributors must follow platform rules. Abuse is investigated and misuse is not tolerated."
            }
          ].map((feature, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 p-6 rounded-lg bg-[#161616]/60 backdrop-blur border border-gray-700"
            >
              <h3 className="text-white text-xl font-bold uppercase">
                {feature.title}
              </h3>
              <p className="text-white text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
