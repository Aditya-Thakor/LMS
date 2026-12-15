import { useAuth } from "../context/AuthContext";
import { courseImages } from "../assets";

function Hero() {
  const { query, setQuery, submitSearch } = useAuth();

  return (
    <section className="relative overflow-hidden bg-white">

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 lg:py-24">

        <div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
            Learn Skills.
            <span className="block text-primary">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Discover expert-led courses and develop skills
            that help you achieve your career goals.
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
            className="mt-8 flex h-[60px] w-full max-w-xl overflow-hidden rounded-xl border border-gray-200 bg-white transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10"
          >

            <span className="flex items-center pl-4 pr-2 text-primary">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for anything..."
              aria-label="Search for anything"
              className="min-w-0 flex-1 bg-transparent text-black outline-none placeholder:text-gray-400 [&::-webkit-search-cancel-button]:hidden"
            />

            <button
              type="submit"
              className="cursor-pointer bg-primary px-6 font-semibold text-white transition hover:bg-primary-dark"
            >
              Search
            </button>

          </form>

          <div className="mt-7 flex flex-wrap gap-6 text-sm font-medium text-gray-700">

            <span>
              <i className="fa-solid fa-circle-check mr-2 text-primary"></i>
              Expert Instructors
            </span>

            <span>
              <i className="fa-solid fa-circle-check mr-2 text-primary"></i>
              Learn at Your Pace
            </span>

          </div>

        </div>

        <div className="relative">

          <img
            src={courseImages.hero}
            alt="Students learning together"
            className="h-80 w-full object-contain mix-blend-multiply sm:h-96"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;
