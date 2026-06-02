function Message({ text, type }) {
  if (!text) return null;

  return (
    <div className={`rounded-md px-4 py-3 text-sm font-semibold ${type === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>
      {text}
    </div>
  );
}

export default Message;
