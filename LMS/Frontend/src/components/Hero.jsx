
import { useAuth } from "../context/AuthContext";

function Hero() {
  const { query, setQuery, submitSearch } = useAuth();

  return (
    <section className="relative overflow-hidden bg-[#111827]">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#F00046]/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2">

        {/* Left Content */}
        <div>

          <span className="font-semibold text-[#F00046]">
            Welcome to LearnHub
          </span>

          <h1 className="mt-4 text-5xl font-bold leading-tight text-white">
            Learn Skills.
            <span className="text-[#F00046]">
              {" "}Build Your Future.
            </span>
          </h1>

          <p className="mt-6 leading-7 text-gray-300">
            Discover expert-led courses and develop skills
            that help you achieve your career goals.
          </p>

          {/* Search Form */}
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
            className="mt-8 flex h-[58px] w-full overflow-hidden rounded-lg border border-white/20 bg-white/10 transition focus-within:border-[#F00046] focus-within:ring-2 focus-within:ring-[#F00046]/20"
          >

            <span className="flex items-center pl-4 pr-2 text-gray-300">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for anything..."
              aria-label="Search for anything"
              className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-gray-400 [&::-webkit-search-cancel-button]:hidden"
            />

            <button
              type="submit"
              className="cursor-pointer bg-[#F00046] px-5 font-medium text-white transition hover:bg-[#D0003C]"
            >
              Search
            </button>

          </form>

        </div>

        {/* Right Image - Same Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
            alt="Students learning"
            className="h-80 w-full rounded-3xl border border-white/10 object-cover shadow-2xl shadow-black/30"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
