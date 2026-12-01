import { Link } from "react-router-dom";

const menu = [
  {
    name: "Profile",
    icon: "fa-user",
  },
  {
    name: "My Courses",
    icon: "fa-book-open",
  },
  {
    name: "Certificates",
    icon: "fa-certificate",
  },
 
];

export default function Sidebar({
  activeTab,
  setActiveTab,
}) {
  return (
    <aside className="w-full rounded-xl bg-[#0B1F4D] p-5 text-white shadow-lg md:w-64">

      <h2 className="mb-6 border-b border-blue-800 pb-4 text-sm font-bold uppercase tracking-wider text-blue-200">
        Student Menu
      </h2>

      <nav className="space-y-2">

        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left font-medium transition-all duration-200 ${
              activeTab === item.name
                ? "border-l-4 border-red-500 bg-[#DC2626] text-white shadow-md"
                : "text-blue-100 hover:bg-[#163A70] hover:text-white"
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5`} />

            <span>{item.name}</span>

            {activeTab === item.name && (
              <i className="fa-solid fa-chevron-right ml-auto text-xs" />
            )}

          </button>
        ))}

      </nav>

      <div className="mt-8 border-t border-blue-800 pt-5">

        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-blue-100 transition hover:bg-[#163A70] hover:text-white"
        >
          <i className="fa-solid fa-house w-5" />
          <span>Back to Home</span>
        </Link>

      </div>

    </aside>
  );
}
