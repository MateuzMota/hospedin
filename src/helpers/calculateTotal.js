import { calculateDiscount } from "./calculatediscount";

export const calculateTotal = (extraWeekendNightsFee, extraGuestFee, totalReservationValue, cleaningFee, nights) => {
  const totalFee = extraWeekendNightsFee + extraGuestFee;
  const subtotal = totalReservationValue + cleaningFee + totalFee;

  return nights > 7 ? calculateDiscount(subtotal) : subtotal;
};