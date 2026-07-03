import Link from "next/link";

import PinterestIcon from "@mui/icons-material/Pinterest";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr] gap-12">

          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              FURNIRA
            </h2>

            <p className="text-gray-500 leading-7 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Nunc vulputate libero et velit interdum.
            </p>

            <div className="flex gap-4">
              <Link
                href="https://pinterest.com"
                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <PinterestIcon fontSize="small" />
              </Link>

              <Link
                href="https://linkedin.com"
                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <LinkedInIcon fontSize="small" />
              </Link>

              <Link
                href="https://instagram.com"
                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <InstagramIcon fontSize="small" />
              </Link>

              <Link
                href="https://facebook.com"
                className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FacebookIcon fontSize="small" />
              </Link>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h6 className="font-semibold mb-5">Pages</h6>

            <ul className="space-y-3 text-gray-500">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about-us">About</Link></li>
              <li><Link href="/product">Product</Link></li>
              <li><Link href="/sustainability">Sustainability</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* CMS Pages */}
          <div>
            <h6 className="font-semibold mb-5">CMS Pages</h6>

            <ul className="space-y-3 text-gray-500">
              <li>Blog</li>
              <li>Blog Categories</li>
              <li>Article</li>
            </ul>
          </div>

          {/* Utility Pages */}
          <div>
            <h6 className="font-semibold mb-5">Utility Pages</h6>

            <ul className="space-y-3 text-gray-500">
              <li>Style Guide</li>
              <li>Changelog</li>
              <li>Licenses</li>
            </ul>
          </div>

          {/* Subscription */}
          <div className="lg:border-1 lg:border-gray-200 lg:pl-10">
            <h4 className="font-semibold mb-4">
              Subscription
            </h4>

            <p className="text-gray-500 mb-6">
              Join our newsletter to stay up to date on furniture topics.
            </p>

            <div className="flex max-w-sm">
              <input
                type="email"
                placeholder="Email Address"
                className="w-64 border border-gray-300 px-4 py-3 outline-none"
              />

              <button className="bg-[#4A4453] text-white px-6 hover:bg-black transition">
                Submit
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© Furnira by Tezardo Studio.</p>

          <p className="mt-3 md:mt-0">
            Powered by Webflow.
          </p>
        </div>
      </div>
    </footer>
  );
}