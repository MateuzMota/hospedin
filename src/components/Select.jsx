export const Select = ({ label, options, value, handleChange }) => {
  return (
    <div>
      <label className="font-thin text-white">{label}</label>

      <select className="text-white text-xl border-2 border-slate-900 border-b-white w-full scheme-dark" value={value} onChange={e => handleChange(e.target.value)}>
        {options.map((element) => (
          <option className="bg-slate-800 text-white" key={element.id} value={element.id}>{element.name}</option>
        ))}
      </select>
    </div>
  );
};