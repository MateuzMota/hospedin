import { calculateDiscount } from "./calculatediscount";

export const calculateTotal = (extraWeekendNightsFee, extraGuestFee, totalReservationValue, cleaningFee) => {
  const totalFee = extraWeekendNightsFee + extraGuestFee;
  const totalWithDiscount = calculateDiscount((totalReservationValue + cleaningFee + totalFee));

  return totalWithDiscount;
}