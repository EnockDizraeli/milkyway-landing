export default function MobileArcade() {
  return (
    <section className="relative w-full bg-default py-20 overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 flex justify-center items-start z-0 pointer-events-none mt-12 arcade-bg">
        <img
          src="./src/assets/image-4.png"
          alt="Mobile Arcade"
          className="w-full max-w-lg h-auto object-contain opacity-90"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 flex flex-col items-center gap-16">

        {/* Two Columns */}
        <div className="w-full flex flex-col lg:flex-row gap-12 items-start">

          {/* Left Column */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <p className="text-yellow-400 uppercase text-sm text-center lg:text-left">
              The Milky Way Online App
            </p>

            <h2 className="text-white text-4xl lg:text-5xl font-bold uppercase leading-tight">
              <span>Your </span>
              <span className="text-yellow-400">Mobile Arcade </span>
              <span>for Fish Table Gaming</span>
            </h2>

            <p className="text-white text-base lg:text-lg">
              The Milky Way Online App is built for players who love fast-paced fish
              table games and competitive action. Play popular titles like Fire
              Kirin Plus, Dragon Slayer, and Ocean King 5 on a fully mobile platform
              designed to help you sharpen your skills and enjoy arcade-style gaming
              anytime, anywhere.
            </p>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 items-center lg:items-end">
            <p className="text-yellow-400 uppercase text-sm text-center lg:text-right">
              What’s New in Milky Way
            </p>

            {/* CTA */}
            <div className="relative w-52 h-16">
              <svg
                viewBox="0 0 206 43"
                className="absolute inset-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.5 0H184.5L207 24.1L184.5 43H21.5L0 21.8L21.5 0Z"
                  fill="#FFFA32"
                />
              </svg>

              <span className="relative z-10 flex h-full items-center justify-center text-black font-medium uppercase">
                Join the Milky Way
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="w-full flex flex-col lg:flex-row gap-12 items-end">

          {/* Feature Cards */}
          <div className="w-full lg:w-1/2">
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  title: "Play Top Fish Games",
                  desc: "Access popular fish table games including Fire Kirin Plus, Dragon Slayer, and Ocean King 5.",
                },
                {
                  title: "Built for Skill & Competition",
                  desc: "Hone your aim, timing, and strategy in fast-paced skill-based gameplay.",
                },
                {
                  title: "Any Device, Any Time",
                  desc: "Play on your smartphone or supported devices anytime — no restrictions.",
                },
                {
                  title: "Your Phone, Your Arcade",
                  desc: "Turn your mobile device into a personal arcade and enjoy smooth gameplay anywhere.",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-4 p-6 rounded-lg bg-white/10 backdrop-blur border border-gray-700"
                >
                  <h3 className="text-white text-xl font-bold uppercase">
                    {card.title}
                  </h3>
                  <p className="text-white text-sm">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Text */}
          <div className="relative z-10 w-full lg:w-1/2 flex items-center">
            <p className="text-white text-base max-w-md text-center lg:text-left">
              We mean it when we say anytime, anywhere! Our app is designed to be
              used on any device from the comfort of your own home and your own
              time.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
