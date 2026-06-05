import logo from './assets/logo.png'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-gray-200 bg-gray-500">
        <div className="mx-auto flex w-[90%] max-w-[1200px] flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <img src={logo} alt="Logo" className="h-11 w-40" />
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-[15px] font-medium text-white md:gap-6">
            <a href="#" className="hover:text-white">
              Home
            </a>
            <a href="#" className="hover:text-white">
              About Us
            </a>
            <div className="group relative">
              <a href="#" className="hover:text-white">
                Services
              </a>
              <div className="absolute left-0 top-full z-10 hidden min-w-[190px] pt-2 group-hover:block">
                <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Web Development
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    App Development
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Digital Marketing
                  </a>
                </div>
              </div>
            </div>
            <a href="#" className="hover:text-white">
              Technology
            </a>
            <a href="#" className="hover:text-white">
              Industry
            </a>
            <a href="#" className="hover:text-white">
              Blogs
            </a>
            <a href="#" className="hover:text-white">
              Contact Us
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="py-14 md:py-20">
          <div className="mx-auto flex w-[90%] max-w-[1200px] flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[560px]">
              <p className="mb-3 text-sm font-bold uppercase tracking-[1px] text-blue-600">
                Welcome to our website
              </p>
              <h1 className="mb-5 text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
                Simple solutions for your business growth
              </h1>
              <p className="mb-8 text-base leading-7 text-gray-600">
                We help businesses build websites, improve online presence, and
                grow with practical technology services.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#"
                  className="rounded-md bg-blue-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Get Started
                </a>
                <a
                  href="#"
                  className="rounded-md border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Learn More
                </a>
              </div>
            </div>

            <div className="w-full max-w-[420px] rounded-lg bg-gray-800 p-6 md:p-8">
              <div className="rounded-lg bg-white p-7 shadow-sm">
                <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                  Why Choose Us
                </h2>
                <p className="mb-4 text-sm leading-7 text-gray-600">
                  We provide simple and reliable services for startups, small
                  businesses, and growing companies.
                </p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-gray-700">
                  <li>Easy communication</li>
                  <li>Affordable solutions</li>
                  <li>On-time delivery</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 bg-gray-500">
        <div className="mx-auto w-[90%] max-w-[1200px] py-12 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:justify-between">
            <div className="max-w-[340px]">
              <img src={logo} alt="Logo" className="h-30 w-30 object-contain" />
              <p className="text-sm leading-7 text-gray-50">
                Basic business website homepage for a company website.
              </p>
            </div>

            <div className="flex flex-col gap-8 sm:flex-row sm:gap-14">
              <div>
                <h4 className="mb-4 text-base font-semibold text-gray-900">
                  Quick Links
                </h4>
                <div className="flex flex-col gap-3 text-sm text-gray-50">
                  <a href="#">
                    Home
                  </a>
                  <a href="#">
                    About Us
                  </a>
                  <a href="#">
                    Services
                  </a>
                  <a href="#">
                    Contact Us
                  </a>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-base font-semibold text-gray-900">
                  More
                </h4>
                <div className="flex flex-col gap-3 text-sm text-gray-50">
                  <a href="#">
                    Technology
                  </a>
                  <a href="#">
                    Industry
                  </a>
                  <a href="#">
                    Blogs
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-5 text-sm text-gray-50">
            2026 All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
