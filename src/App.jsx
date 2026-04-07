import { calculateTarifario } from "./helpers/calculateTarifario"
import { Datepicker } from "./components/Datepicker";
import { Input } from "./components/Input";
import { ACCOMMODATIONS } from "./data/accomodations";
import { Select } from "./components/Select";
import { useReservation } from "./hooks/useReservation";
import { useEffect } from "react";

export const App = () => {
  const {
    accommodation, setAccommodation,
    checkin, setCheckin,
    checkout, setCheckout,
    guests, setGuests,
    result, setResult,
    error, setError
  } = useReservation();

  const mockData = ACCOMMODATIONS.find(a => a.id === accommodation);
  const options = ACCOMMODATIONS.map(({ id, name }) => ({ id, name }));

  useEffect(() => {
    if (error) {
      alert(error)
    }
  }, [error])

  const handleSubmit = () => {
    const data = calculateTarifario(mockData, accommodation, checkin, checkout, guests, setError)

    setResult(data);
  }

  return (
    <div className="w-full h-screen bg-purple-400">
      <Select options={options} value={accommodation} handleChange={setAccommodation} />
      <Input value={guests} handleChange={setGuests} />
      <Datepicker value={checkin} handleChange={setCheckin} />
      <Datepicker value={checkout} handleChange={setCheckout} />

      {result && (<div>{result.total}</div>)}

      <button onClick={handleSubmit}>Calcular valor da estadia</button>
    </div>
  )
}
