import { useState } from 'react';
import { toast } from 'react-toastify';
import { createProduct, updateProduct } from '../api/productsApi';

const emptyForm = {
  name: '',
  price: '',
  description: '',
  category: '',
  stock: '',
  isAvailable: true,
};

function ProductForm({ product, onSuccess, onCancel }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState(
    product
      ? {
          name: product.name ?? '',
          price: product.price ?? '',
          description: product.description ?? '',
          category: product.category ?? '',
          stock: product.stock ?? '',
          isAvailable: product.isAvailable ?? true,
        }
      : emptyForm,
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error('Nama produk wajib diisi');
      return;
    }
    if (form.price === '' || Number(form.price) < 0) {
      toast.error('Harga produk tidak valid');
      return;
    }

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      description: form.description?.trim() || undefined,
      category: form.category?.trim() || undefined,
      stock: form.stock === '' ? 0 : Number(form.stock),
      isAvailable: Boolean(form.isAvailable),
    };

    try {
      setSubmitting(true);
      if (isEdit) {
        await updateProduct(product.id, payload);
        toast.success('Produk berhasil diperbarui!');
      } else {
        await createProduct(payload);
        toast.success('Produk berhasil ditambahkan!');
      }
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan produk');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="product-form__group">
        <label>Nama Produk</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Contoh: Keyboard Mechanical"
          disabled={submitting}
          required
        />
      </div>

      <div className="product-form__row">
        <div className="product-form__group">
          <label>Harga (Rp)</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            min="0"
            step="100"
            disabled={submitting}
            required
          />
        </div>

        <div className="product-form__group">
          <label>Stok</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            min="0"
            disabled={submitting}
          />
        </div>
      </div>

      <div className="product-form__group">
        <label>Kategori</label>
        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Contoh: Elektronik"
          disabled={submitting}
        />
      </div>

      <div className="product-form__group">
        <label>Deskripsi</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Deskripsi singkat produk"
          disabled={submitting}
        />
      </div>

      <label className="product-form__checkbox">
        <input
          type="checkbox"
          name="isAvailable"
          checked={form.isAvailable}
          onChange={handleChange}
          disabled={submitting}
        />
        Produk tersedia
      </label>

      <div className="product-form__actions">
        <button type="button" onClick={onCancel} className="btn btn--ghost" disabled={submitting}>
          Batal
        </button>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Produk'}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
