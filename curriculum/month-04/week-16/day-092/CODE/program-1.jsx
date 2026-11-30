export function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;
  return (
    <div className="border rounded-xl p-4 flex flex-col justify-between">
      <div><h3 className="font-bold">{product.title}</h3><p>Rs.{product.price}</p></div>
      <button disabled={outOfStock} onClick={() => onAdd(product)}>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</button>
    </div>
  );
}
