// Labelled text input.
function Input({ label, id, className = "", ...props }) {
  return (
    <label className="block text-sm font-medium" htmlFor={id}>
      {label}
      <input id={id} className={`mt-1 block w-full rounded border border-slate-300 px-3 py-2 ${className}`} {...props} />
    </label>
  );
}

export default Input;
