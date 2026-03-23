export default function SSDetailCleaningLandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-neutral-100" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 inline-block rounded-full border px-4 py-1 text-sm font-medium tracking-wide text-neutral-700">
                Local • Reliable • Fast
              </p>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                SS Detail & Cleaning
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
                Professional car detailing and home cleaning services made simple.
                Book trusted local help fast and get quality service you can count on.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#quote"
                  className="rounded-2xl bg-neutral-900 px-6 py-3 text-center font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  Get a Free Quote
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border px-6 py-3 text-center font-semibold text-neutral-900 transition hover:bg-neutral-50"
                >
                  View Services
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-neutral-600">
                <span>✔ Interior & Exterior Detailing</span>
                <span>✔ House Cleaning</span>
                <span>✔ Easy Booking</span>
              </div>
            </div>

            <div className="rounded-3xl border bg-white p-6 shadow-xl">
              <div className="rounded-2xl bg-neutral-100 p-6">
                <h2 className="text-2xl font-semibold">Request Service</h2>
                <p className="mt-2 text-sm text-neutral-600">
                  Fill out your info and we’ll reach out with pricing and availability.
                </p>
                <form id="quote" className="mt-6 space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-2xl border px-4 py-3 outline-none ring-0 transition focus:border-neutral-900"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-2xl border px-4 py-3 outline-none transition focus:border-neutral-900"
                  />
                  <input
                    type="text"
                    placeholder="City / Area"
                    className="w-full rounded-2xl border px-4 py-3 outline-none transition focus:border-neutral-900"
                  />
                  <select className="w-full rounded-2xl border bg-white px-4 py-3 outline-none transition focus:border-neutral-900">
                    <option>Choose a Service</option>
                    <option>Car Detailing</option>
                    <option>House Cleaning</option>
                    <option>Both</option>
                  </select>
                  <textarea
                    placeholder="Tell us what you need"
                    rows={4}
                    className="w-full rounded-2xl border px-4 py-3 outline-none transition focus:border-neutral-900"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-neutral-900 px-6 py-3 font-semibold text-white transition hover:opacity-90"
                  >
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Cleaning services that save you time and make life easier
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Car Detailing</h3>
            <p className="mt-3 text-neutral-600">
              Interior cleanups, exterior washes, deep detailing, and more to keep your vehicle looking fresh.
            </p>
          </div>
          <div className="rounded-3xl border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">House Cleaning</h3>
            <p className="mt-3 text-neutral-600">
              Routine cleans, deep cleans, and move-in or move-out cleaning tailored to your home and schedule.
            </p>
          </div>
          <div className="rounded-3xl border p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Easy Scheduling</h3>
            <p className="mt-3 text-neutral-600">
              Simple booking, fast response times, and dependable service from trusted local professionals.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <div className="text-3xl font-bold">01</div>
              <h3 className="mt-4 text-xl font-semibold">Tell us what you need</h3>
              <p className="mt-3 text-neutral-600">
                Fill out the form with your service request and location.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <div className="text-3xl font-bold">02</div>
              <h3 className="mt-4 text-xl font-semibold">Get matched fast</h3>
              <p className="mt-3 text-neutral-600">
                We review your request and connect you with the right service option.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <div className="text-3xl font-bold">03</div>
              <h3 className="mt-4 text-xl font-semibold">Book and enjoy</h3>
              <p className="mt-3 text-neutral-600">
                Confirm your appointment and enjoy a cleaner car or home.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] bg-neutral-900 px-8 py-14 text-white md:px-14">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                Ready to book with SS Detail & Cleaning?
              </h2>
              <p className="mt-4 max-w-xl text-neutral-300">
                Reach out today and let us help you get your car or home cleaned without the hassle.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row md:justify-end">
              <a
                href="#quote"
                className="rounded-2xl bg-white px-6 py-3 text-center font-semibold text-neutral-900"
              >
                Request a Quote
              </a>
              <a
                href="tel:+10000000000"
                className="rounded-2xl border border-white/30 px-6 py-3 text-center font-semibold text-white"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

