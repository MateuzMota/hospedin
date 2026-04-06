import { calculateExtraGuestsFee } from './calculateExtraGuestsFee'

export const calculateTarifatio = ( accomodation, checkin, checkout, guests ) => {
  const extraGuestFee = calculateExtraGuestsFee(accomodation, guests);

  return extraGuestFee;
}