export default function EmptyState({ message, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-10 text-center text-gray-600">
      <i className="fa-solid fa-folder-open mb-3 text-3xl text-primary" />
      <p>{message}</p>
      {children}
    </div>
  );
}
