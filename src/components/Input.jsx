export const Input = ({ label, value, handleChange }) => {
  return (
    <div className="flex flex-col">
      <label className="font-thin text-white">{label}</label>
      <input className="text-xl text-white border-2 border-slate-900 border-b-white scheme-dark" type="number" min={1} value={value} onChange={e => handleChange(e.target.value)} />
    </div>
  );
};