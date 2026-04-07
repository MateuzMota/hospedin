export const Input = ({ value, handleChange }) => {
  return (
    <input type="number" min={1} value={value} onChange={e => handleChange(e.target.value)} />
  );
};