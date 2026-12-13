export default function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white transition hover:bg-black"
    >
      {children}
    </button>
  );
}
