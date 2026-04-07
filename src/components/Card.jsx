import { Divider } from "./Divider"

export const Card = ({accommodation, nights, pricePerNight, cleaningFee, total}) => {
  return (
    <div className="w-full bg-slate-800 rounded-xl py-6 px-4">
      <div className="flex-row gap-4">
        <div className="flex-row items-start">
          <p className="text-white/70">Nome da acomodação</p>
          <strong className="text-white">{accommodation}</strong>
        </div>

        <Divider />

        <div className="flex-row items-start">
          <p className="text-white/70">Número de noites</p>
          <strong className="text-white">{nights}</strong>
        </div>

        <Divider />

        <div className="flex-row items-start">
          <p className="text-white/70">Valor das diárias</p>
          <strong className="text-white">{pricePerNight}</strong>
        </div>

        <Divider />

        <div className="flex-row items-start">
          <p className="text-white/70">Taxa de limpeza</p>
          <strong className="text-white">{cleaningFee}</strong>
        </div>

        <Divider />

        <div className="flex-row items-start">
          <p className="text-white/70">Total final</p>
          <strong className="text-white">{total}</strong>
        </div>
      </div>
    </div>
  )
}