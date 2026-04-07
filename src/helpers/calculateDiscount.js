export const calculateDiscount = (value) => {
  const discount = value * 10 / 100;
  const valueWithDiscount = value - discount;

  return valueWithDiscount
}