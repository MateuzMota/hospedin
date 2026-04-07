

export const validateReservationPeriod = (data, checkin, checkout) => {
  const nights = (new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24);

  if (nights <= 0) throw Error('A data de checkout deve ser posterior ao check-in.');
  if (nights < data.minNights) throw Error(`A acomodação "${data.name}" exige mínimo de ${data.minNights} noites. Seu período tem ${nights} noite${nights === 1 ? '' : 's'}.`);

  return nights;
}