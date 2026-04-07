export const calculateExtraWeekendFee = (data, weekendNights) => {
  const pricePerNightWithExtraFee = data.pricePerNight * 20 / 100;
  const total = pricePerNightWithExtraFee * weekendNights;

  return total;
}