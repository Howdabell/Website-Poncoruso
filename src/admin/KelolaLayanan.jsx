import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  nama: '', ikon: 'FileText', deskripsi: '', persyaratan: '', prosedur: '', estimasi_waktu: '', biaya: 'Gratis'
};

function LayananModal({ title, form, setForm, onSave, onClose }) {
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => { e.preventDefault(); onSave(); };

  return (
    <div className="admin-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal" style={{ maxWidth: '600px' }}>
        <div className="admin-modal-header">
          <h3>{title}</h3>
          <button className="admin-modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
            <div className="admin-form-group">
              <label>Nama Layanan *</label>
              <input name="nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div className="admin-form-group">
              <label>Deskripsi Singkat</label>
              <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows={2} />
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Estimasi Waktu</label>
                <input name="estimasi_waktu" value={form.estimasi_waktu} onChange={handleChange} placeholder="Contoh: 1 hari" />
              </div>
              <div className="admin-form-group">
                <label>Biaya</label>
                <input name="biaya" value={form.biaya} onChange={handleChange} placeholder="Contoh: Gratis" />
              </div>
            </div>
            <div className="admin-form-group">
              <label>Persyaratan (Pisahkan dengan Enter)</label>
              <textarea name="persyaratan" value={form.persyaratan} onChange={handleChange} rows={4} placeholder="- Fotocopy KTP\n- Pengantar RT" />
            </div>
            <div className="admin-form-group">
              <label>Prosedur (Pisahkan dengan Enter)</label>
              <textarea name="prosedur" value={form.prosedur} onChange={handleChange} rows={4} placeholder="- Datang ke desa\n- Serahkan berkas" />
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

export default function KelolaLayanan() {
  const { layananData, addLayanan, updateLayanan, deleteLayanan } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const handleAdd = () => { setEditTarget(null); setForm(EMPTY_FORM); setShowModal(true); };
  const handleEdit = (item) => { setEditTarget(item); setForm(item); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editTarget) await updateLayanan(editTarget.id, form);
      else await addLayanan(form);
      setShowModal(false);
    } catch (e) { alert(e.message); }
  };

  const handleDelete = async (id) => {
    if (confirm('Hapus layanan publik ini?')) {
      try { await deleteLayanan(id); } catch (e) { alert(e.message); }
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Layanan Publik</h2>
          <p>Daftar layanan administrasi desa</p>
        </div>
        <button className="admin-btn admin-btn--add" onClick={handleAdd}>+ Tambah Layanan</button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama Layanan</th>
              <th>Waktu</th>
              <th>Biaya</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {layananData.map((l) => (
              <tr key={l.id}>
                <td><strong>{l.nama}</strong></td>
                <td>{l.estimasi_waktu}</td>
                <td><span className="admin-badge">{l.biaya}</span></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-btn admin-btn--edit" onClick={() => handleEdit(l)}>✏️ Edit</button>
                    <button className="admin-btn admin-btn--delete" onClick={() => handleDelete(l.id)}>🗑️ Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <LayananModal
          title={editTarget ? 'Edit Layanan' : 'Tambah Layanan'}
          form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
