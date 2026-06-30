export default function Button({ children, className = "", variant = "primary", ...props }) {
  const styles = {
    primary: "bg-brand text-white hover:bg-blue-700",
    secondary: "border border-line bg-white text-ink hover:bg-slate-50",
    danger: "bg-danger text-white hover:bg-red-700"
  };

  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
