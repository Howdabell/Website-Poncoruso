import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  nama: '', deskripsi: '', pemilik: '', kontak: '', kategori: 'Makanan'
};

function UMKMModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => { e.preventDefault(); onSave(); };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal">
        <div className="admin-modal-header">
          <h3>{title}</h3>
          <button className="admin-modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label>Nama Produk / Usaha *</label>
              <input name="nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div className="admin-form-group">
              <label>Deskripsi Singkat</label>
              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows={3} />
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Nama Pemilik</label>
                <input name="pemilik" value={form.pemilik} onChange={handleChange} />
              </div>
              <div className="admin-form-group">
                <label>Kontak (No HP)</label>
                <input name="kontak" value={form.kontak} onChange={handleChange} />
              </div>
            </div>
            <div className="admin-form-group">
              <label>Kategori</label>
              <select name="kategori" value={form.kategori} onChange={handleChange}>
                <option value="Makanan">Makanan</option>
                <option value="Minuman">Minuman</option>
                <option value="Kerajinan">Kerajinan</option>
                <option value="Jasa">Jasa</option>
                <option value="Lainnya">Lainnya</option>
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

export default function KelolaUMKM() {
  const { umkmData, addUmkm, updateUmkm, deleteUmkm } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const handleAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setShowModal(true); };
  const handleEdit = (item) => { setEditTarget(item); setForm(item); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editTarget) await updateUmkm(editTarget.id, form);
      else await addUmkm(form);
      setShowModal(false);
    } catch (e) { alert(e.message); }
  };

  const handleDelete = async (id) => {
    if (confirm('Hapus UMKM ini?')) {
      try { await deleteUmkm(id); } catch (e) { alert(e.message); }
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola UMKM Desa</h2>
          <p>Daftar usaha mikro, kecil, dan menengah</p>
        </div>
        <button className="admin-btn admin-btn--add" onClick={handleAdd}>+ Tambah UMKM</button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama Usaha</th>
              <th>Kategori</th>
              <th>Pemilik</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {umkmData.map((u) => (
              <tr key={u.id}>
                <td><strong>{u.nama}</strong></td>
                <td><span className="admin-badge">{u.kategori}</span></td>
                <td>{u.pemilik}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-btn admin-btn--edit" onClick={() => handleEdit(u)}>✏️ Edit</button>
                    <button className="admin-btn admin-btn--delete" onClick={() => handleDelete(u.id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <UMKMModal
          title={editTarget ? 'Edit UMKM' : 'Tambah UMKM'}
          form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
