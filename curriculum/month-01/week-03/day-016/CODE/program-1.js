const calcTotal = (price, discountPct = 10, taxPct = 18) => {
  const afterDiscount = price * (1 - discountPct / 100);
  return Number((afterDiscount * (1 + taxPct / 100)).toFixed(2));
};
console.log(calcTotal(1000), calcTotal(1000, 20));
