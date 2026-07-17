import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">

        {/* Hero Section */}
        <section
          className="
          min-h-[80vh]
          flex
          items-center
          justify-center
          bg-white
          dark:bg-black
        "
        >
          <div className="text-center max-w-4xl px-6">

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Find Professional
              <br />
              Tailors Near You
            </h1>

            <p
              className="
              text-lg
              md:text-xl
              text-gray-600
              dark:text-gray-400
              mb-8
            "
            >
              Connect with expert tailors,
              order custom clothing,
              and discover handmade fashion.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">

              <Link
                href="/tailors"
                className="
                px-6
                py-3
                rounded-lg
                bg-black
                text-white
                dark:bg-white
                dark:text-black
                font-medium
                hover:scale-105
                transition
                "
              >
                Browse Tailors
              </Link>

              <Link
                href="/register"
                className="
                px-6
                py-3
                rounded-lg
                border
                border-gray-300
                dark:border-zinc-700
                hover:bg-gray-100
                dark:hover:bg-zinc-900
                transition
                "
              >
                Become A Seller
              </Link>

            </div>

          </div>
        </section>

        {/* Features */}
        <section className="max-w-7xl mx-auto py-20 px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose FitCraft?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div
              className="
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="font-bold text-2xl mb-4">
                Skilled Tailors
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Find experienced tailors
                for every clothing style.
              </p>
            </div>

            <div
              className="
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="font-bold text-2xl mb-4">
                Real Time Chat
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Discuss measurements,
                delivery schedules and designs.
              </p>
            </div>

            <div
              className="
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="font-bold text-2xl mb-4">
                Secure Payments
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Pay safely through
                integrated payment gateways.
              </p>
            </div>

          </div>

        </section>

        {/* Statistics */}
        <section className="max-w-7xl mx-auto py-20 px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Platform Statistics
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div
              className="
              text-center
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="text-5xl font-bold mb-2">
                500+
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Tailors
              </p>
            </div>

            <div
              className="
              text-center
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="text-5xl font-bold mb-2">
                3000+
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Orders
              </p>
            </div>

            <div
              className="
              text-center
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="text-5xl font-bold mb-2">
                1000+
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Customers
              </p>
            </div>

            <div
              className="
              text-center
              p-8
              rounded-xl
              border
              border-gray-200
              dark:border-zinc-800
              bg-gray-50
              dark:bg-zinc-900
              "
            >
              <h3 className="text-5xl font-bold mb-2">
                4.9★
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                Average Rating
              </p>
            </div>

          </div>

        </section>

      </main>
    </>
  );
}