import { CTAButton } from "./CTAButton";


export default function HeroSection() {
  return (
    <section className="relative w-full overflow-x-hidden bg-black hero pb-12">

      {/* Main content */}
      <div className="w-full">
        <div className="mx-auto  px-1 pt-40 text-center text-white">
          <p className="text-sm uppercase tracking-widest">
            The Milky Way Online App
          </p>

          <h1 className="mt-6 uppercase leading-tight heading-1">
            A Complete Fish Game <br/> Arcade In{" "}
            <span className="text-[#fffa32]">One App</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-xl font-thin">
            Enjoy a wide selection of fish table games designed for smooth play
            on any device. Jump in anytime and experience arcade-level excitement
            on your smartphone.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex justify-center gap-4">
            <CTAButton label="Facebook Page" variant="primary" />
            <CTAButton label="Join The Milky Way" variant="secondary" />
          </div>
        </div>
      </div>

      {/* Image strip */}
      <div className="w-full overflow-hidden mx-auto align-center justify-center">
        <div className="mx-auto mt-32 flex gap-10 px-6">
          {["src/assets/car_1.png", "src/assets/car_2.png", "src/assets/car_3.png",].map((img) => (
            <img
              key={img}
              src={`/${img}`}
              alt=""
              className="h-[350px] w-[620px] flex-shrink-0 rounded-3xl object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

