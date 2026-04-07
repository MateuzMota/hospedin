import { ACCOMMODATIONS } from '../data/accomodations';
import { calculateExtraGuestsFee } from './calculateExtraGuestsFee'
import { countWeekendNights } from './countWeekendNights';
import { validateReservationPeriod } from './validateReservationPeriod';


export const calculateTarifatio = (accomodation, checkin, checkout, guests ) => {
  const accommodationFind = ACCOMMODATIONS.find(a => a.id === accomodation);

  let nights = 0;

  try {
    nights = validateReservationPeriod(accommodationFind, checkin, checkout);
  } catch (error) {
    alert(error);
    return;
  }

  const extraGuestFee = calculateExtraGuestsFee(accomodation, guests);

  const weekendNights = countWeekendNights(checkin, checkout);

  return extraGuestFee, weekendNights, nights;
}