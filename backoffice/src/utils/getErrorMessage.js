export default function getErrorMessage(error) {
  const data = error?.response?.data;

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    const messages = data.errors.map((item) => item.message).filter(Boolean);
    if (messages.length > 0) return messages.join("\n");
  }

  return (
    data?.message ||
    data?.error ||
    error?.message ||
    "An unexpected error occurred"
  );
}
