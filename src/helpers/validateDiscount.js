import { calculateDiscount } from "./calculatediscount";

export const validateDiscout = (nights, value) => {
  if (nights >= 7) {
    return calculateDiscount(value);
  }

  return null;
}