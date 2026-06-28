import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Grow Your Business with Our SaaS Platform
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Collect leads, verify emails, manage customers, and scale your
            business with ease.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/signup"
              className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold"
            >
              Start Free
            </Link>

            <button className="border border-white px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="Dashboard"
            className="rounded-xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;