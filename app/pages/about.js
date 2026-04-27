import Head from "next/head";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Head>
        <title>About - CodeManz</title>
        <meta name="description" content="Learn more about CodeManz" />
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
                  href="/pages/services"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Services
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
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
              About CodeManz
            </h1>

            <div className="prose max-w-none">
              <p className="text-lg text-gray-600 mb-4">
                CodeManz is a premier web development company dedicated to
                creating innovative digital solutions for businesses of all
                sizes. With years of experience in the industry, we combine
                technical expertise with creative design to deliver exceptional
                results.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 mb-4">
                To empower businesses with cutting-edge web technologies that
                drive growth, enhance user experience, and achieve digital
                transformation goals.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
                Our Values
              </h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Innovation and creativity in every project</li>
                <li>Commitment to quality and excellence</li>
                <li>Client-centric approach and transparent communication</li>
                <li>Continuous learning and adaptation to new technologies</li>
                <li>Sustainable and scalable solutions</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
                Our Team
              </h2>
              <p className="text-gray-600 mb-4">
                Our team consists of talented developers, designers, and project
                managers who are passionate about creating exceptional digital
                experiences. We work collaboratively to bring your vision to
                life.
              </p>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/pages/services"
                className="bg-blue text-white px-6 py-3 rounded-md hover:bg-blue-700"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
