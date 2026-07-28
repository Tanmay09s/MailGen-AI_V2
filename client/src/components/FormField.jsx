const FormField = ({ label, icon: Icon, error, ...inputProps }) => (
  <div>
    <label className="mb-2 block text-sm font-medium" style={{ color: "var(--ink-soft)" }}>
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2"
          style={{ color: "var(--ink-faint)" }}
        />
      )}
      <input
        {...inputProps}
        className={`w-full rounded-2xl border py-3.5 ${Icon ? "pl-12" : "pl-4"} pr-4 text-sm outline-none transition`}
        style={{
          background: "var(--paper)",
          borderColor: error ? "var(--stamp)" : "var(--line)",
          color: "var(--ink)",
        }}
      />
    </div>
    {error && (
      <p className="mt-1.5 text-xs" style={{ color: "var(--stamp)" }}>
        {error}
      </p>
    )}
  </div>
);

export default FormField;
