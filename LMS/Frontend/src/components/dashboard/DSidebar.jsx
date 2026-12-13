import { Link } from "react-router-dom";

export default function DSidebar({
  title,
  icon,
  items,
  activeTab,
  onSelect,
  open,
  onClose,
  onLogout,
  offset = "md:top-[72px] md:h-[calc(100vh-72px)]",
}) {
  return (
    <>
      {open && (
        <button type="button" aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-30 bg-black/50 md:hidden" />
      )}

      <aside className={`fixed left-0 top-0 z-40 flex h-screen w-[260px] shrink-0 flex-col overflow-y-auto bg-black p-6 text-white transition-transform md:sticky ${offset} ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className={`fa-solid ${icon} rounded-xl bg-primary py-3 px-7 text-center text-xl`} />
            <h2 className="text-xl font-bold">{title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close menu" className="md:hidden">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {items.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                onSelect(item.name);
                onClose();
              }}
              aria-current={activeTab === item.name ? "page" : undefined}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${activeTab === item.name ? "bg-primary text-white" : "text-gray-300 hover:bg-white/10"}`}
            >
              <i className={`fa-solid ${item.icon.replace("fa-solid ", "")} w-5`} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-8 border-t border-white/10 pt-5">
          <Link to="/" className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-semibold transition text-gray-300 hover:bg-white/10">
            <i className="fa-solid fa-house w-5" />
            View Site
          </Link>
          <button type="button" onClick={onLogout} className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-semibold transition text-red-300 hover:bg-white/10">
            <i className="fa-solid fa-right-from-bracket w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
