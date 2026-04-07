export const Datepicker = ({ label, value, handleChange }) => {
  return (
    <div className="flex flex-col w-full">
      <label className="font-thin text-white">{label}</label>

      <input
        className="text-xl text-white border-2 border-slate-900 border-b-white scheme-dark"
        type="date"
        value={value}
        min={new Date().toISOString().split('T')[0]}
        onChange={e => handleChange(e.target.value)}
      />
    </div>
  )
}