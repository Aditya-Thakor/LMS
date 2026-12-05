import { useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/courses?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section id="categories" className="bg-[#F5F7F2] px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#45A98F]">
            Find Your Interest
          </span>

          <h2 className="mt-2 text-3xl font-bold text-[#102A2A] sm:text-4xl">
            Explore Categories
          </h2>

          <p className="mt-3 text-[#647873]">
            Choose your learning path and start building your future.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => handleCategoryClick(item.name)}
              className="group rounded-2xl border border-[#DCE7E1] bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#65BFA8] hover:shadow-xl hover:shadow-[#102A2A]/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#DDF3E9] text-[#247D68] transition duration-300 group-hover:bg-[#65BFA8] group-hover:text-[#102A2A]">
                <i className={`${item.icon} text-2xl`}></i>
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#102A2A] transition group-hover:text-[#247D68]">
                {item.name}
              </h3>

              <p className="mt-2 text-sm text-[#71827C]">
                {item.count}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#45A98F]">
                Explore
                <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"></i>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;
