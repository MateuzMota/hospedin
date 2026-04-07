export const calculateExtraGuestsFee = (data, guests) => {
  if (guests > data.maxGuests) {
    const extraGuests = guests - data.maxGuests;
    const extraGuestsFee = extraGuests * data.extraGuestFee;

    return extraGuestsFee;
  }

  return 0;
}