import Image from "next/image";

import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";


export default function SusFeature() {
  const heroImage = "https://assets-global.website-files.com/633f955964f4f97fdcf650af/63570a55650075719e38b36d_SustainabilityImg02-p-1080.webp";

  return (
    <>
      {/* Quote Section */}
      <section className="bg-[#F5F3F8] py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-8">
          <p className=" flex justify-center text-[28px] italic font-dark leading-[1.5] text-[#2D2D2D]">
            Design is also essential to the durability of furniture. People constantly change.
            <br />
            Classy designs are easily adapted to new trends
            and changing life situations. This 
            <br />
            minimizes the need for replacement and is therefore gentler on the environment.
          </p>
        </div>
      </section>

      {/* Strategy Section */}
      <section className="grid grid-cols-2 min-h-screen">
        {/* Left */}
        <div className="flex items-end bg-secondary px-20">
          <div className="max-w-[500px]">
            <h2 className="text-[50px] leading-[1.08] font-medium text-[#222222] tracking-[-0.03em]">
              Our strategy for
             <br />
              environment
            </h2>

            <p className="mt-10 text-[18px] leading-[2] text-[#666666]">
              Lorem ipsum dolor sit amet, consectetur adipiscing 
              <br />
              elit. Nunc vulputate libero et velit interdum, ac aliquet 
              <br />
              odio mattis.
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="relative h-screen">
          <Image
            src={heroImage}
            alt="Environment"
            fill
            className="object-cover"
          />
        </div>
      </section>

       {/* Features Section */}
      <section className="border-t border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-10 px-8">

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <LocalOfferOutlinedIcon />
            </div>

            <div>
              <h3 className="text-xl font-medium">Discount For Member</h3>
              <p className="text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
              <CreditCardOutlinedIcon />
            </div>

            <div>
              <h3 className="text-xl font-medium">Secure Payment</h3>
              <p className="text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
              <PublicOutlinedIcon />
            </div>

            <div>
              <h3 className="text-xl font-medium">Worldwide Shipping</h3>
              <p className="text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
              <ConfirmationNumberOutlinedIcon />
            </div>

            <div>
              <h3 className="text-xl font-medium">2 Years Warranty</h3>
              <p className="text-gray-500 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

        </div>
      </section>
     
    </>
  );
}