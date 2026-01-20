import { CTAButton } from "./CTAButton"

export default function CallToAction() {
  return (
    <section className="flex flex-col justify-start items-center w-full relative overflow-hidden gap-8 px-6 py-20 bg-default">
      {/* Background Image */}
      <div className="relative w-full max-w-[1440px] h-[600px] rounded-lg overflow-hidden bg-cta">

        {/* Content */}
        <div className="absolute top-32 left-6 flex flex-col gap-7 max-w-lg md:max-w-xl">
          <p className="text-sm uppercase tracking-wider text-white">
            Anytime. Anywhere. Any Device.
          </p>

          <h2 className="text-4xl md:text-5xl font-bold uppercase text-[#fffa32] leading-tight">
            Enter the Milky Way of Fish Games
          </h2>

          <p className="text-white text-base md:text-lg">
            Experience fast-paced fish table gaming with stunning visuals and smooth performance.
            From Fire Kirin Plus to Ocean King, the action is always within reach.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-6">
            <CTAButton label="DOWNLOAD" variant="dark" />
            <CTAButton label="JOIN THE MILKY WAY" variant="yellow" />
          </div>
        </div>
      </div>
    </section>
  )
}
