export default function StatusBadge({ status }) {
  const styles = {
    Published: "bg-primary/10 text-primary",
    Pending: "bg-primary/10 text-primary",
    Rejected: "bg-red-100 text-red-700",
    Draft: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
 styles[status] || styles.Draft
 }`}
    >
      {status || "Draft"}
    </span>
  );
}
