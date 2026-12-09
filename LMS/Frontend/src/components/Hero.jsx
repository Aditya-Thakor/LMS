import { useAuth } from "../context/AuthContext";
import {courseImages} from "../assets";
function Hero() {
  const { query, setQuery, submitSearch } = useAuth();

  return (
    <section className="relative overflow-hidden bg-[#F5F7F2]">

      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#65BFA8]/15 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#DDF3E9]/70 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 lg:py-24">

        <div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#18332E] sm:text-5xl lg:text-6xl">
            Learn Skills.
            <span className="block text-[#45A98F]">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#647A72] sm:text-lg">
            Discover expert-led courses and develop skills
            that help you achieve your career goals.
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
            className="mt-8 flex h-[60px] w-full max-w-xl overflow-hidden rounded-xl border border-[#DCE7E1] bg-white shadow-lg shadow-[#18332E]/5 transition focus-within:border-[#65BFA8] focus-within:ring-2 focus-within:ring-[#65BFA8]/20"
          >

            <span className="flex items-center pl-4 pr-2 text-[#45A98F]">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for anything..."
              aria-label="Search for anything"
              className="min-w-0 flex-1 bg-transparent text-[#18332E] outline-none placeholder:text-[#9AAEA5] [&::-webkit-search-cancel-button]:hidden"
            />

            <button
              type="submit"
              className="cursor-pointer bg-[#65BFA8] px-6 font-semibold text-[#102A2A] transition hover:bg-[#45A98F]"
            >
              Search
            </button>

          </form>

          <div className="mt-7 flex flex-wrap gap-6 text-sm font-medium text-[#647A72]">

            <span>
              <i className="fa-solid fa-circle-check mr-2 text-[#45A98F]"></i>
              Expert Instructors
            </span>

            <span>
              <i className="fa-solid fa-circle-check mr-2 text-[#45A98F]"></i>
              Learn at Your Pace
            </span>

          </div>

        </div>

        <div className="relative">

          <div className="absolute -inset-3 rounded-3xl bg-[#65BFA8]/20 blur-xl"></div>

          <img
            src={courseImages.hero}
            alt="Students learning together"
            className="relative h-80 w-full rounded-3xl border border-[#DCE7E1] object-cover shadow-2xl shadow-[#18332E]/10 sm:h-96"
          />

          
        </div>

      </div>
    </section>
  );
}

export default Hero;
