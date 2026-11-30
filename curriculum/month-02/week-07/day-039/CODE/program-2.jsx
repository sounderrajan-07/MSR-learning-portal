function CartSummary({ items }) {
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  return <p>Subtotal: Rs.{subtotal}</p>;
}
