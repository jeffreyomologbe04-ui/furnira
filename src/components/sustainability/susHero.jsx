import Image from "next/image";



export default function SusHero() {
    const heroImage = "https://assets-global.website-files.com/633f955964f4f97fdcf650af/63570a57b97d196cc060b496_SustainabilityImg01-p-1080.webp" // Replace with your image
  return (
    <section className="py-28">
      <div className="max-w-[1400px] mx-auto">

        {/* Quote */}
        <div className="flex justify-center max-w-[1320px] mx-auto px-8">
          <h1 className="text-[#222222] text-[50px] leading-[1.08] font-medium tracking-[-0.04em]">
            “Our mission is to collect unique & timeless
            <br />
            designartifacts. From heritage to contemporary.”
          </h1>
        </div>

        {/* Image + Content */}
        <div className="mt-24 grid grid-cols-2 items-center">

          {/* Image */}
          <div className="relative h-[760px]">
            <Image
              src={heroImage}
              alt="Sustainability"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="flex items-end h-[760px] px-24 bg-secondary">
            <div className="max-w-[500px]">
              <h2 className="text-[50px] leading-[1.08] font-medium text-[#222222] tracking-[-0.03em]">
                Commitment to the
                <br />
                environment
              </h2>

              <p className="mt-10 text-[18px] leading-[2] text-[#666666]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Nunc vulputate libero et velit interdum, ac aliquet odio
                mattis.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}