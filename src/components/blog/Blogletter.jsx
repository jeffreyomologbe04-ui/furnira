import Image from "next/image";

export default function Blogletter() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2">

        {/* Left Side */}
        <div className="bg-[#f5f5f5] flex items-center px-10 py-14">
          <div className="w-full">
            <h2 className="text-4xl font-medium leading-tight text-gray-900">
              Sign up for our newsletter to receive special offers, news and
              great events.
            </h2>

            <form className="mt-10 flex">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 border border-gray-300 px-4 py-3 outline-none bg-white"
              />

              <button
                type="submit"
                className="bg-[#4a4453] text-white px-8 py-3 hover:bg-black transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative h-[420px]">
          <Image
            src="/images/newsletter-chair.jpg"
            alt="Chair"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}