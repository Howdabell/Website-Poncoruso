import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  nama: '',
  jabatan: '',
  foto: '',
  urutan: 99,
};

function PemerintahanModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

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
              <label>Nama Lengkap *</label>
              <input name="nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div className="admin-form-group">
              <label>Jabatan *</label>
              <input name="jabatan" value={form.jabatan} onChange={handleChange} required />
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Urutan Tampil (Kecil ke Besar)</label>
                <input type="number" name="urutan" value={form.urutan} onChange={handleChange} />
              </div>
              <div className="admin-form-group">
                <label>URL Foto (Opsional)</label>
                <input name="foto" value={form.foto} onChange={handleChange} />
              </div>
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

export default function KelolaPemerintahan() {
  const { pemerintahanData, addPemerintahan, updatePemerintahan, deletePemerintahan } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const handleAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setShowModal(true); };
  const handleEdit = (item) => { setEditTarget(item); setForm(item); setShowModal(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (editTarget) await updatePemerintahan(editTarget.id, form);
      else await addPemerintahan(form);
      setShowModal(false);
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus perangkat desa ini?')) {
      try { await deletePemerintahan(id); } catch (e) { alert(e.message); }
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Pemerintahan</h2>
          <p>Struktur organisasi perangkat desa</p>
        </div>
        <button className="admin-btn admin-btn--add" onClick={handleAdd}>+ Tambah Perangkat</button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Urutan</th>
              <th>Nama</th>
              <th>Jabatan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pemerintahanData.map((p) => (
              <tr key={p.id}>
                <td>{p.urutan}</td>
                <td>{p.nama}</td>
                <td><span className="admin-badge">{p.jabatan}</span></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-btn admin-btn--edit" onClick={() => handleEdit(p)}>✏️ Edit</button>
                    <button className="admin-btn admin-btn--delete" onClick={() => handleDelete(p.id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <PemerintahanModal
          title={editTarget ? 'Edit Perangkat' : 'Tambah Perangkat'}
          form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
