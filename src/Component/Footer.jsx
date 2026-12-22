
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Logo & Description */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              MovieDB
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Discover the latest movies, popular films,
              top-rated movies and upcoming releases.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/popular" className="hover:text-white">Popular Movies</a></li>
              <li><a href="/top" className="hover:text-white">Top Rated</a></li>
              <li><a href="/upcoming" className="hover:text-white">Upcoming</a></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              About MovieDB
            </h3>
            <p className="text-sm text-gray-400">
              Your destination for exploring movies and
              discovering information about your favourite films.
            </p>
          </div>

        </div>

        <hr className="border-gray-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between
                        items-center gap-3 text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} MovieDB. All Rights Reserved.
          </p>
          <p>
            Developed with React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
