import Head from "next/head";
import Link from "next/link";

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - CodeManz</title>
        <meta
          name="description"
          content="Explore our web development services"
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/pages">
                  <h1 className="text-xl font-bold text-gray-900">CodeManz</h1>
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                <Link
                  href="/pages"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Home
                </Link>
                <Link
                  href="/pages/about"
                  className="text-gray-700 hover:text-gray-900"
                >
                  About
                </Link>
                <Link
                  href="/pages/checkout"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-lg text-gray-600">
              Comprehensive web development solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Custom Web Development
              </h3>
              <p className="text-gray-600 mb-4">
                Tailored web applications built with modern frameworks like
                React, Next.js, and Node.js
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Responsive design</li>
                <li>• API integration</li>
                <li>• Database design</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                UI/UX Design
              </h3>
              <p className="text-gray-600 mb-4">
                Beautiful and intuitive user interfaces that enhance user
                experience
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Wireframing & prototyping</li>
                <li>• User research</li>
                <li>• Design systems</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                E-commerce Solutions
              </h3>
              <p className="text-gray-600 mb-4">
                Complete online stores with payment processing and inventory
                management
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Shopping cart functionality</li>
                <li>• Payment gateway integration</li>
                <li>• Order management</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Web Application Development
              </h3>
              <p className="text-gray-600 mb-4">
                Feature-rich applications for business automation and
                productivity
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Custom dashboards</li>
                <li>• Data visualization</li>
                <li>• Real-time updates</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Performance Optimization
              </h3>
              <p className="text-gray-600 mb-4">
                Speed and performance improvements for existing websites
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Code optimization</li>
                <li>• Image optimization</li>
                <li>• SEO improvements</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-blue mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Technical Consulting
              </h3>
              <p className="text-gray-600 mb-4">
                Expert guidance for your digital transformation journey
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Architecture planning</li>
                <li>• Technology stack selection</li>
                <li>• Best practices</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pages/checkout"
              className="bg-blue text-white px-8 py-3 rounded-md hover:bg-blue-700 text-lg"
            >
              Get Started Today
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
