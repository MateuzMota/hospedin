import { calculateTarifario } from "./helpers/calculateTarifario"
import { Datepicker } from "./components/Datepicker";
import { Card } from "./components/Card"
import { Input } from "./components/Input";
import { ACCOMMODATIONS } from "./data/accomodations";
import { Select } from "./components/Select";
import { useReservation } from "./hooks/useReservation";
import { useEffect } from "react";
import { Spinner } from "./components/Spinner";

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
    setResult(null);

    const data = calculateTarifario(mockData, accommodation, checkin, checkout, guests, setError);

    setTimeout(() => {
      setResult(data);
    }, 1500)
  }

  return (
    <div className="w-full h-full bg-slate-950">
      <div className="flex flex-col w-180 h-screen p-6 bg-slate-900 m-auto gap-6">
        <div className="flex flex-col gap-4">
          <Select label="Nome da acomodação" options={options} value={accommodation} handleChange={setAccommodation} />
          <Input label="Quantidade de adultos" value={guests} handleChange={setGuests} />

          <div className="flex flex-row gap-4">
            <Datepicker label="Dia de Check In" value={checkin} handleChange={setCheckin} />
            <Datepicker label="Dia de Check Out" value={checkout} handleChange={setCheckout} />
          </div>
        </div>

        {result ? (
          <Card
            accommodation={result.name}
            nights={result.nights}
            pricePerNight={result.pricePerNight}
            cleaningFee={result.cleaningFee}
            total={result.total}
          />
        ) : (
          <div className="flex flex-row w-full justify-center items-center h-fit">
            <Spinner />
          </div>
        )}

        <button className="h-12 bg-white rounded-xl w-full" onClick={handleSubmit}>
          <strong className="text-slate-900 uppercase">Calcular valor da estadia</strong>
        </button>
      </div>
    </div>
  )
}
