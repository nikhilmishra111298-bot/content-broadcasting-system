export default function StatusBadge({ status }) {
  const styles = {
    APPROVED: "bg-green-100 text-green-700 border-green-200",
    REJECTED: "bg-red-100 text-red-700 border-red-200",
    PENDING: "bg-yellow-100 text-yellow-700 border-yellow-200",
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold border ${
        styles[status] || styles.PENDING
      }`}
    >
      {status}
    </span>
  );
}