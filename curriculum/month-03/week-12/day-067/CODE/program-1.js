export function calculateInvoiceTotal(subtotal, discountPct = 0, gstPct = 18) {
  const discounted = subtotal * (1 - discountPct / 100);
  const tax = Number((discounted * (gstPct / 100)).toFixed(2));
  return { subtotal, tax, total: Number((discounted + tax).toFixed(2)) };
}
console.log(calculateInvoiceTotal(1000, 10));
