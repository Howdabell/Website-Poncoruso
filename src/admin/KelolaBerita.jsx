import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  judul: '',
  kategori: 'Pemerintahan',
  tanggal: new Date().toISOString().split('T')[0],
  ringkasan: '',
  konten: '',
  gambar: '',
};

const KATEGORI_OPTIONS = [
  'Pemerintahan',
  'Kesehatan',
  'Ekonomi',
  'Infrastruktur',
  'Sosial',
  'Budaya',
  'Pendidikan',
  'Lainnya',
];

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  try {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

/* ---- Modal Component ---- */
function BeritaModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.ringkasan.trim()) return;
    onSave();
  };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="berita-modal-title">
        <div className="admin-modal-header">
          <h3 id="berita-modal-title">{title}</h3>
          <button className="admin-modal-close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label htmlFor="b-judul">Judul Berita *</label>
              <input
                id="b-judul"
                name="judul"
                value={form.judul}
                onChange={handleChange}
                placeholder="Masukkan judul berita"
                required
              />
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label htmlFor="b-kategori">Kategori</label>
                <select id="b-kategori" name="kategori" value={form.kategori} onChange={handleChange}>
                  {KATEGORI_OPTIONS.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>
              <div className="admin-form-group">
                <label htmlFor="b-tanggal">Tanggal</label>
                <input
                  id="b-tanggal"
                  type="date"
                  name="tanggal"
                  value={form.tanggal}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="admin-form-group">
              <label htmlFor="b-ringkasan">Ringkasan *</label>
              <textarea
                id="b-ringkasan"
                name="ringkasan"
                value={form.ringkasan}
                onChange={handleChange}
                placeholder="Ringkasan singkat berita"
                style={{ minHeight: '80px' }}
                required
              />
            </div>
            <div className="admin-form-group">
              <label htmlFor="b-konten">Konten Lengkap</label>
              <textarea
                id="b-konten"
                name="konten"
                value={form.konten}
                onChange={handleChange}
                placeholder="Isi lengkap berita"
                style={{ minHeight: '130px' }}
              />
            </div>
            <div className="admin-form-group">
              <label>Gambar Berita</label>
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
                    style={{ width: '100%', maxHeight: '120px', objectFit: 'cover', display: 'block' }}
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn--cancel" onClick={onClose}>Batal</button>
            <button type="submit" className="admin-btn admin-btn--save">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---- Confirm Delete Modal ---- */
function ConfirmDelete({ item, onConfirm, onClose }) {
  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal admin-modal--sm" role="dialog" aria-modal="true">
        <div className="admin-confirm">
          <div className="admin-confirm-icon" aria-hidden="true"></div>
          <h4>Hapus Berita?</h4>
          <p>
            Berita <strong style={{ color: 'var(--admin-text)' }}>"{item.judul}"</strong> akan dihapus
            permanen dan tidak dapat dikembalikan.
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
export default function KelolaBerita() {
  const { beritaData, addBerita, updateBerita, deleteBerita } = useAdmin();

  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null); // null = add mode, object = edit mode
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = beritaData.filter(
    (b) =>
      b.judul.toLowerCase().includes(search.toLowerCase()) ||
      b.kategori.toLowerCase().includes(search.toLowerCase()),
  );

  /* Open add modal */
  const handleAdd = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  /* Open edit modal */
  const handleEdit = (item) => {
    setEditTarget(item);
    setForm({
      judul: item.judul || '',
      kategori: item.kategori || 'Pemerintahan',
      tanggal: item.tanggal || EMPTY_FORM.tanggal,
      ringkasan: item.ringkasan || '',
      konten: item.konten || '',
      gambar: item.gambar || '',
    });
    setShowModal(true);
  };

  /* Save (add or update) */
  const handleSave = async () => {
    setSaving(true);
    try {
      if (editTarget) {
        await updateBerita(editTarget.id, form);
      } else {
        await addBerita(form);
      }
      setShowModal(false);
    } catch (error) {
      alert('Gagal menyimpan berita: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  /* Delete */
  const handleDeleteConfirm = async () => {
    try {
      await deleteBerita(deleteTarget.id);
      setDeleteTarget(null);
    } catch (error) {
      alert('Gagal menghapus berita: ' + error.message);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Berita</h2>
          <p>Tambah, edit, dan hapus artikel berita desa</p>
        </div>
        <button id="btn-tambah-berita" className="admin-btn admin-btn--add" onClick={handleAdd}>
          + Tambah Berita
        </button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <input
          id="search-berita"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul atau kategori berita..."
          style={{
            background: 'var(--admin-surface)',
            border: '1px solid rgba(201,168,76,0.18)',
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

      {/* Table */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h3>Daftar Berita</h3>
          <span style={{ color: 'var(--admin-muted)', fontSize: '0.85rem' }}>
            {filtered.length} dari {beritaData.length} berita
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="admin-empty">
            <div className="admin-empty-icon" aria-hidden="true"></div>
            <p>{search ? 'Tidak ada berita yang cocok.' : 'Belum ada berita. Klik "+ Tambah Berita" untuk mulai.'}</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Kategori</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id}>
                    <td className="admin-cell-title">{b.judul}</td>
                    <td>
                      <span className="admin-badge">{b.kategori}</span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatDate(b.tanggal)}</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          className="admin-btn admin-btn--edit"
                          onClick={() => handleEdit(b)}
                          aria-label={`Edit ${b.judul}`}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-btn admin-btn--delete"
                          onClick={() => setDeleteTarget(b)}
                          aria-label={`Hapus ${b.judul}`}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <BeritaModal
          title={editTarget ? 'Edit Berita' : 'Tambah Berita Baru'}
          form={form}
          setForm={setForm}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Delete Confirm Modal */}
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
