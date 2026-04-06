import { ACCOMMODATIONS } from "../data/accomodations"

export const calculateExtraGuestsFee = (accomodation, guests) => {
  const accommodation_find = ACCOMMODATIONS.find(a => a.id === accomodation);

  if (guests > accommodation_find.maxGuests) {
    const extraGuests = guests - accommodation_find.maxGuests;
    const extraGuestsFee = extraGuests * accommodation_find.extraGuestFee;

    return extraGuestsFee;
  }

  return 0;
}