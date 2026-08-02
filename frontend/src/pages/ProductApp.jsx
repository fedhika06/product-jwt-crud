import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { deleteProduct, getProducts } from '../api/productsApi';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/Modal';
import ProductForm from '../components/ProductForm';
import ProductItem from '../components/ProductItem';

function ProductApp() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = useCallback(async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);
      const response = await getProducts(searchTerm);
      setProducts(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Gagal mengambil data produk. Pastikan backend NestJS berjalan dan Anda sudah login.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts(search);
  };

  const handleAddClick = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleDeleteClick = async (product) => {
    if (!window.confirm(`Yakin ingin menghapus produk "${product.name}"?`)) return;
    try {
      setIsSubmitting(true);
      await deleteProduct(product.id);
      toast.success('Produk berhasil dihapus!');
      await fetchProducts(search);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menghapus produk');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSuccess = async () => {
    setModalOpen(false);
    await fetchProducts(search);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="app-shell">
      <div className="product-app">
        <header className="product-app__header">
          <div>
            <h1>📦 Manajemen Produk</h1>
            <p>Tugas 12 — Full-Stack CRUD + JWT Authentication</p>
          </div>
          <div className="product-app__header-actions">
            <span className="product-app__user">👋 Halo, {user?.name || user?.email}</span>
            <button onClick={handleAddClick} className="btn btn--primary">
              + Tambah Produk
            </button>
            <button onClick={handleLogout} className="btn btn--ghost">
              Logout
            </button>
          </div>
        </header>

        <form onSubmit={handleSearchSubmit} className="product-app__search">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari produk berdasarkan nama atau kategori..."
          />
          <button type="submit" className="btn btn--primary">
            Cari
          </button>
        </form>

        {loading && products.length === 0 ? (
          <div className="product-app__loading">
            <div className="spinner"></div>
            Memuat produk...
          </div>
        ) : error ? (
          <div className="product-app__error">
            <h2>Gagal memuat data</h2>
            <p>{error}</p>
            <button onClick={() => fetchProducts(search)} className="btn btn--primary">
              Coba Lagi
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="product-app__empty">Belum ada produk yang cocok.</div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                busy={isSubmitting}
              />
            ))}
          </div>
        )}

        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
        >
          <ProductForm
            product={editingProduct}
            onSuccess={handleFormSuccess}
            onCancel={() => setModalOpen(false)}
          />
        </Modal>
      </div>
    </div>
  );
}

export default ProductApp;
