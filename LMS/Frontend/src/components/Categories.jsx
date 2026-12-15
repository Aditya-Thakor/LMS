import { useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

function Categories() {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/courses?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section id="categories" className="bg-white px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Find Your Interest
          </span>

          <h2 className="mt-2 text-3xl font-bold text-black sm:text-4xl">
            Explore Categories
          </h2>

          <p className="mt-3 text-gray-600">
            Choose your learning path and start building your future.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => handleCategoryClick(item.name)}
              className="group rounded-2xl border border-gray-200 bg-white p-6 text-left transition hover:border-primary"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                <i className={`${item.icon} text-2xl`}></i>
              </div>

              <h3 className="mt-5 text-lg font-bold text-black transition group-hover:text-primary">
                {item.name}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {item.count}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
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
