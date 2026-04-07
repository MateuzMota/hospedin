import { calculateExtraGuestsFee } from './calculateExtraGuestsFee'
import { calculateExtraWeekendFee } from './calculateExtraWeekendFee';
import { calculateTotal } from './calculateTotal';
import { countWeekendNights } from './countWeekendNights';
import { validateReservationPeriod } from './validateReservationPeriod';

export const calculateTarifario = (data, accomodation, checkin, checkout, guests, setError) => {
  let nights = 0;

  try {
    nights = validateReservationPeriod(data, checkin, checkout);
  } catch (error) {
    setError(error)
    return;
  }

  const extraGuestFee = calculateExtraGuestsFee(accomodation, guests);
  const weekendNights = countWeekendNights(checkin, checkout);
  const extraWeekendNightsFee = calculateExtraWeekendFee(data, weekendNights);
  const cleaningFee = data.cleaningFee;
  const totalReservationValue = nights * data.pricePerNight;
  const total = calculateTotal(extraWeekendNightsFee, extraGuestFee, totalReservationValue, cleaningFee);

  return {
    name: data.name,
    nights,
    pricePerNight: data.pricePerNight,
    cleaningFee: data.cleaningFee,
    guests,
    total,
  };
}