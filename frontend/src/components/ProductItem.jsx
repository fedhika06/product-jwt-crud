function formatRupiah(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num);
}

function ProductItem({ product, onEdit, onDelete, busy }) {
  return (
    <div className="product-card">
      <div className="product-card__header">
        <h3 className="product-card__name">{product.name}</h3>
        <span
          className={`product-card__badge ${
            product.isAvailable ? 'product-card__badge--available' : 'product-card__badge--unavailable'
          }`}
        >
          {product.isAvailable ? 'Tersedia' : 'Tidak Tersedia'}
        </span>
      </div>

      {product.category && (
        <span className="product-card__category">{product.category}</span>
      )}

      {product.description && (
        <p className="product-card__description">{product.description}</p>
      )}

      <div className="product-card__meta">
        <span className="product-card__price">{formatRupiah(product.price)}</span>
        <span className="product-card__stock">Stok: {product.stock}</span>
      </div>

      <div className="product-card__actions">
        <button className="btn btn--ghost" onClick={() => onEdit(product)} disabled={busy}>
          Edit
        </button>
        <button className="btn btn--danger" onClick={() => onDelete(product)} disabled={busy}>
          Hapus
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
