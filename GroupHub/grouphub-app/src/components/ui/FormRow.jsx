export default function FormRow({ label, children }) {
  return (
    <label className="row">
      <span className="row-label">{label}</span>
      {children}
    </label>
  )
}
