export const Select = ({ options, value, handleChange }) => {
  return (
    <select value={value} onChange={e => handleChange(e.target.value)}>
      {options.map((element) => (
        <option key={element.id} value={element.id}>{element.name}</option>
      ))}
    </select>
  );
};