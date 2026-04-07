export const Datepicker = ({value, handleChange}) => {
  return (
    <input
      type="date"
      value={value}
      min={new Date().toISOString().split('T')[0]}
      onChange={e => handleChange(e.target.value)}
    />
  )
}