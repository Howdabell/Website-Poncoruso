import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const KATEGORI_OPTIONS = ['Alam', 'Wisata', 'Kegiatan', 'Budaya', 'Infrastruktur', 'Pemerintahan', 'Lainnya'];

const EMPTY_FORM = {
  gambar: '',
  caption: '',
  kategori: 'Alam',
};

/* ---- Modal ---- */
function GaleriModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.caption.trim()) return;
    onSave();
  };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="galeri-modal-title">
        <div className="admin-modal-header">
          <h3 id="galeri-modal-title">{title}</h3>
          <button className="admin-modal-close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label>Foto Galeri</label>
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
              {/* Image preview */}
              {form.gambar && (
                <div
                  style={{
                    marginTop: '10px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    maxHeight: '180px',
                    border: '1px solid rgba(201,168,76,0.15)',
                  }}
                >
                  <img
                    src={form.gambar}
                    alt="Preview"
                    style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', display: 'block' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
            <div className="admin-form-group">
              <label htmlFor="g-caption">Caption / Keterangan *</label>
              <input
                id="g-caption"
                name="caption"
                value={form.caption}
                onChange={handleChange}
                placeholder="Contoh: Kegiatan Gotong Royong Desa"
                required
              />
            </div>
            <div className="admin-form-group">
              <label htmlFor="g-kategori">Kategori</label>
              <select id="g-kategori" name="kategori" value={form.kategori} onChange={handleChange}>
                {KATEGORI_OPTIONS.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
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
          <div className="admin-confirm-icon">🗑️</div>
          <h4>Hapus Foto?</h4>
          <p>
            Foto <strong style={{ color: 'var(--admin-text)' }}>"{item.caption}"</strong> akan dihapus
            permanen dari galeri.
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
export default function KelolaGaleri() {
  const { galeriData, addGaleri, updateGaleri, deleteGaleri } = useAdmin();

  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [saving, setSaving] = useState(false);

  const filtered =
    filterKategori === 'Semua'
      ? galeriData
      : galeriData.filter((g) => g.kategori === filterKategori);

  const handleAdd = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditTarget(item);
    setForm({
      gambar: item.gambar || '',
      caption: item.caption || '',
      kategori: item.kategori || 'Alam',
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editTarget) {
        await updateGaleri(editTarget.id, form);
      } else {
        await addGaleri(form);
      }
      setShowModal(false);
    } catch (error) {
      alert('Gagal menyimpan foto: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteGaleri(deleteTarget.id);
      setDeleteTarget(null);
    } catch (error) {
      alert('Gagal menghapus foto: ' + error.message);
    }
  };

  /* Unique categories for filter tabs */
  const allKategori = ['Semua', ...new Set(galeriData.map((g) => g.kategori))];

  return (
    <div>
      {/* Header */}
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Galeri</h2>
          <p>Tambah, edit, dan hapus foto galeri desa</p>
        </div>
        <button id="btn-tambah-galeri" className="admin-btn admin-btn--add" onClick={handleAdd}>
          + Tambah Foto
        </button>
      </div>

      {/* Filter tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        {allKategori.map((k) => (
          <button
            key={k}
            onClick={() => setFilterKategori(k)}
            style={{
              padding: '6px 16px',
              borderRadius: '100px',
              border: '1px solid',
              borderColor: filterKategori === k ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.12)',
              background: filterKategori === k ? 'rgba(201,168,76,0.15)' : 'transparent',
              color: filterKategori === k ? '#C9A84C' : 'var(--admin-muted)',
              fontSize: '0.8rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 200ms ease',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            {k}
            <span style={{ marginLeft: '6px', opacity: 0.7 }}>
              {k === 'Semua' ? galeriData.length : galeriData.filter((g) => g.kategori === k).length}
            </span>
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filtered.length === 0 ? (
        <div
          style={{
            background: 'var(--admin-surface)',
            border: '1px solid rgba(201,168,76,0.08)',
            borderRadius: '14px',
          }}
        >
          <div className="admin-empty">
            <div className="admin-empty-icon">🖼️</div>
            <p>Belum ada foto di kategori ini. Klik "+ Tambah Foto" untuk mulai.</p>
          </div>
        </div>
      ) : (
        <div className="admin-galeri-grid">
          {filtered.map((g) => (
            <div key={g.id} className="admin-galeri-card">
              {/* Image */}
              {g.gambar ? (
                <img
                  src={g.gambar}
                  alt={g.caption}
                  className="admin-galeri-img"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className="admin-galeri-img-placeholder"
                style={{ display: g.gambar ? 'none' : 'flex' }}
              >
                🖼️
              </div>

              {/* Info */}
              <div className="admin-galeri-info">
                <div className="admin-galeri-caption">{g.caption}</div>
                <span className="admin-badge" style={{ fontSize: '0.65rem' }}>
                  {g.kategori}
                </span>
                <div className="admin-galeri-actions">
                  <button
                    className="admin-btn admin-btn--edit"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => handleEdit(g)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="admin-btn admin-btn--delete"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => setDeleteTarget(g)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Total count */}
      {galeriData.length > 0 && (
        <div
          style={{
            textAlign: 'center',
            marginTop: '20px',
            color: 'var(--admin-muted)',
            fontSize: '0.8rem',
          }}
        >
          Menampilkan {filtered.length} dari {galeriData.length} foto
        </div>
      )}

      {/* Modals */}
      {showModal && (
        <GaleriModal
          title={editTarget ? '✏️ Edit Foto Galeri' : '➕ Tambah Foto Baru'}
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
