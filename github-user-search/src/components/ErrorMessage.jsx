export default function ErrorMessage({
  message,
}) {
  return (
    <div className="mt-8 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-2xl px-5 py-4 text-red-500">
      {message}
    </div>
  );
}