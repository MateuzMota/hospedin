// import { calculateTarifatio } from "./helpers/calculateTarifario"
import { Datepicker } from "./components/Datepicker";
import { Input } from "./components/Input";
import { ACCOMMODATIONS } from "./data/accomodations";
import { Select } from "./components/Select";
import { useReservation } from "./hooks/useReservation";

export const App = () => {
  // const mockData = ACCOMMODATIONS.find(a => a.id === accomodation);
  const options = ACCOMMODATIONS.map(({ id, name }) => ({ id, name }));

  const {
    checkin, setCheckin,
    checkout, setCheckout,
    guests, setGuests,
    accommodation, setAccommodation,
  } = useReservation();

  return (
    <div className="w-full h-screen bg-purple-400">
      <Select options={options} value={accommodation} handleChange={setAccommodation} />
      <Input value={guests} handleChange={setGuests} />
      <Datepicker value={checkin} handleChange={setCheckin} />
      <Datepicker value={checkout} handleChange={setCheckout} />
    </div>
  )
}
