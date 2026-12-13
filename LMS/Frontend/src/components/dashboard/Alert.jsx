export default function Alert({ message, type, onClose }) {
  if (!message) return null;

  const style = type === "error"
    ? "border-red-200 bg-red-50 text-red-700"
    : "border-primary bg-primary/10 text-black";

  return (
    <div role="status" className={`mb-6 flex items-center justify-between gap-3 rounded-xl border p-4 text-sm font-medium ${style}`}>
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Close notification">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}
