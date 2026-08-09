import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  nama: '',
  deskripsi: '',
  lokasi: '',
  tiket: 'Gratis',
  gambar: '',
};

/* ---- Modal ---- */
function WisataModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nama.trim()) return;
    onSave();
  };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="wisata-modal-title">
        <div className="admin-modal-header">
          <h3 id="wisata-modal-title">{title}</h3>
          <button className="admin-modal-close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label htmlFor="w-nama">Nama Wisata *</label>
              <input
                id="w-nama"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Contoh: Bukit Panorama Srumbung"
                required
              />
            </div>
            <div className="admin-form-group">
              <label htmlFor="w-deskripsi">Deskripsi</label>
              <textarea
                id="w-deskripsi"
                name="deskripsi"
                value={form.deskripsi}
                onChange={handleChange}
                placeholder="Deskripsi singkat destinasi wisata"
                style={{ minHeight: '100px' }}
              />
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label htmlFor="w-lokasi">Lokasi</label>
                <input
                  id="w-lokasi"
                  name="lokasi"
                  value={form.lokasi}
                  onChange={handleChange}
                  placeholder="Contoh: Dusun Srumbung Gunung"
                />
              </div>
              <div className="admin-form-group">
                <label htmlFor="w-tiket">Harga Tiket</label>
                <input
                  id="w-tiket"
                  name="tiket"
                  value={form.tiket}
                  onChange={handleChange}
                  placeholder="Contoh: Rp 5.000 atau Gratis"
                />
              </div>
            </div>
            <div className="admin-form-group">
              <label>Gambar Wisata</label>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        setForm(prev => ({ ...prev, gambar: event.target?.result || '' }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    border: '1px solid rgba(201,168,76,0.22)',
                    borderRadius: '8px',
                    background: 'var(--admin-surface)',
                    color: 'var(--admin-text)',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                />
              </div>
              {form.gambar && (
                <div style={{ marginTop: '10px', borderRadius: '8px', overflow: 'hidden', maxHeight: '120px' }}>
                  <img
                    src={form.gambar}
                    alt="Preview"
                    style={{ width: '100%', maxHeight: '120px', objectFit: 'cover' }}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn--cancel" onClick={onClose}>Batal</button>
            <button type="submit" className="admin-btn admin-btn--save">💾 Simpan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---- Confirm Delete ---- */
function ConfirmDelete({ item, onConfirm, onClose }) {
  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal admin-modal--sm" role="dialog" aria-modal="true">
        <div className="admin-confirm">
          <div className="admin-confirm-icon" aria-hidden="true"></div>
          <h4>Hapus Wisata?</h4>
          <p>
            Destinasi <strong style={{ color: 'var(--admin-text)' }}>"{item.nama}"</strong> akan dihapus
            permanen.
          </p>
          <div className="admin-confirm-actions">
            <button className="admin-btn admin-btn--cancel" onClick={onClose}>Batal</button>
            <button className="admin-btn admin-btn--confirm-delete" onClick={onConfirm}>Ya, Hapus</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Main Page ---- */
export default function KelolaWisata() {
  const { wisataData, addWisata, updateWisata, deleteWisata } = useAdmin();

  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = wisataData.filter(
    (w) =>
      w.nama.toLowerCase().includes(search.toLowerCase()) ||
      (w.lokasi || '').toLowerCase().includes(search.toLowerCase()),
  );

  const handleAdd = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditTarget(item);
    setForm({
      nama: item.nama || '',
      deskripsi: item.deskripsi || '',
      lokasi: item.lokasi || '',
      tiket: item.tiket || 'Gratis',
      gambar: item.gambar || '',
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editTarget) {
        await updateWisata(editTarget.id, form);
      } else {
        await addWisata(form);
      }
      setShowModal(false);
    } catch (error) {
      alert('Gagal menyimpan wisata: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteWisata(deleteTarget.id);
      setDeleteTarget(null);
    } catch (error) {
      alert('Gagal menghapus wisata: ' + error.message);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Wisata</h2>
          <p>Tambah, edit, dan hapus destinasi wisata desa</p>
        </div>
        <button id="btn-tambah-wisata" className="admin-btn admin-btn--add" onClick={handleAdd}>
          + Tambah Wisata
        </button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <input
          id="search-wisata"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama atau lokasi wisata..."
          style={{
            background: 'var(--admin-surface)',
            border: '1px solid rgba(201,168,76,0.22)',
            borderRadius: '10px',
            padding: '10px 16px',
            color: 'var(--admin-text)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            outline: 'none',
            width: '100%',
            maxWidth: '400px',
          }}
        />
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div
          className="admin-section"
          style={{ borderRadius: '14px', overflow: 'hidden' }}
        >
          <div className="admin-empty">
            <div className="admin-empty-icon" aria-hidden="true"></div>
            <p>
              {search
                ? 'Tidak ada wisata yang cocok.'
                : 'Belum ada wisata. Klik "+ Tambah Wisata" untuk mulai.'}
            </p>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {filtered.map((w) => (
            <div
              key={w.id}
              style={{
                background: 'var(--admin-surface)',
                border: '1px solid rgba(201,168,76,0.18)',
                borderRadius: '14px',
                overflow: 'hidden',
                transition: 'all 300ms ease',
              }}
            >
              {/* Image */}
              {w.gambar ? (
                <img
                  src={w.gambar}
                  alt={w.nama}
                  style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <div
                  style={{
                    height: '160px',
                    background: 'var(--admin-surface-alt)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.5rem',
                  }}
                >
                </div>
              )}

              {/* Info */}
              <div style={{ padding: '16px' }}>
                <div style={{ color: 'var(--admin-text)', fontWeight: '600', fontSize: '1rem', marginBottom: '6px' }}>
                  {w.nama}
                </div>
                {w.lokasi && (
                  <div style={{ color: 'var(--admin-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>
                    {w.lokasi}
                  </div>
                )}
                <div style={{ marginBottom: '10px' }}>
                  <span className="admin-badge" style={{ background: 'rgba(91,138,60,0.12)', color: '#7FB356', borderColor: 'rgba(91,138,60,0.25)' }}>
                    {w.tiket || 'Gratis'}
                  </span>
                </div>
                {w.deskripsi && (
                  <p
                    style={{
                      color: 'var(--admin-muted)',
                      fontSize: '0.8rem',
                      lineHeight: '1.5',
                      margin: '0 0 12px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {w.deskripsi}
                  </p>
                )}
                <div className="admin-actions">
                  <button
                    className="admin-btn admin-btn--edit"
                    onClick={() => handleEdit(w)}
                  >
                    Edit
                  </button>
                  <button
                    className="admin-btn admin-btn--delete"
                    onClick={() => setDeleteTarget(w)}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {showModal && (
        <WisataModal
          title={editTarget ? 'Edit Wisata' : 'Tambah Wisata Baru'}
          form={form}
          setForm={setForm}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
      {deleteTarget && (
        <ConfirmDelete
          item={deleteTarget}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
