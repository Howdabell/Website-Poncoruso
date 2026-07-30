import { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  tahun: new Date().getFullYear(), kategori: 'Pendapatan', nama: '', jumlah: 0
};

function APBDesModal({ title, form, setForm, onSave, onClose }) {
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
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Tahun Anggaran *</label>
                <input type="number" name="tahun" value={form.tahun} onChange={handleChange} required />
              </div>
              <div className="admin-form-group">
                <label>Kategori *</label>
                <select name="kategori" value={form.kategori} onChange={handleChange}>
                  <option value="Pendapatan">Pendapatan</option>
                  <option value="Belanja">Belanja</option>
                </select>
              </div>
            </div>
            <div className="admin-form-group">
              <label>Nama Rincian *</label>
              <input name="nama" value={form.nama} onChange={handleChange} placeholder="Contoh: Dana Desa (DD)" required />
            </div>
            <div className="admin-form-group">
              <label>Jumlah (Rupiah) *</label>
              <input type="number" name="jumlah" value={form.jumlah} onChange={handleChange} required />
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

export default function KelolaAPBDes() {
  const { apbdesData, addApbdes, updateApbdes, deleteApbdes } = useAdmin();
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterTahun, setFilterTahun] = useState(new Date().getFullYear());

  const handleAdd = () => { setEditTarget(null); setForm({ ...EMPTY_FORM, tahun: filterTahun }); setShowModal(true); };
  const handleEdit = (item) => { setEditTarget(item); setForm(item); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editTarget) await updateApbdes(editTarget.id, form);
      else await addApbdes(form);
      setShowModal(false);
    } catch (e) { alert(e.message); }
  };

  const handleDelete = async (id) => {
    if (confirm('Hapus rincian APBDes ini?')) {
      try { await deleteApbdes(id); } catch (e) { alert(e.message); }
    }
  };

  const formatCurrency = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(num);

  const years = [...new Set(apbdesData.map(a => a.tahun))].sort((a, b) => b - a);
  useEffect(() => {
  if (years.length > 0 && !years.includes(filterTahun)) {
    setFilterTahun(years[0]);
  }
  }, [apbdesData]);
  const currentData = apbdesData.filter(a => a.tahun === filterTahun);
  
  const totalPendapatan = currentData.filter(a => a.kategori === 'Pendapatan').reduce((sum, item) => sum + Number(item.jumlah), 0);
  const totalBelanja = currentData.filter(a => a.kategori === 'Belanja').reduce((sum, item) => sum + Number(item.jumlah), 0);

  return (
    <div>
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola APBDes</h2>
          <p>Transparansi Pendapatan dan Belanja Desa</p>
        </div>
        <button className="admin-btn admin-btn--add" onClick={handleAdd}>+ Tambah Data</button>
      </div>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <span style={{ color: 'var(--admin-text)' }}>Tahun Anggaran:</span>
        <select 
          value={filterTahun} 
          onChange={(e) => setFilterTahun(Number(e.target.value))}
          style={{ padding: '6px 12px', background: 'var(--admin-surface)', color: 'var(--admin-text)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: '6px' }}
        >
          {years.length === 0 && <option value={new Date().getFullYear()}>{new Date().getFullYear()}</option>}
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div className="admin-stat-card" style={{ borderTop: '3px solid #7FB356' }}>
          <h4 style={{ color: 'var(--admin-text)', margin: 0 }}>Total Pendapatan</h4>
          <h2 style={{ color: '#7FB356', marginTop: '10px', marginBottom: 0 }}>{formatCurrency(totalPendapatan)}</h2>
        </div>
        <div className="admin-stat-card" style={{ borderTop: '3px solid #E63946' }}>
          <h4 style={{ color: 'var(--admin-text)', margin: 0 }}>Total Belanja</h4>
          <h2 style={{ color: '#E63946', marginTop: '10px', marginBottom: 0 }}>{formatCurrency(totalBelanja)}</h2>
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Kategori</th>
              <th>Nama Rincian</th>
              <th>Jumlah</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((a) => (
              <tr key={a.id}>
                <td>
                  <span className="admin-badge" style={{ background: a.kategori === 'Pendapatan' ? 'rgba(91,138,60,0.2)' : 'rgba(230,57,70,0.2)', color: a.kategori === 'Pendapatan' ? '#7FB356' : '#E63946' }}>
                    {a.kategori}
                  </span>
                </td>
                <td>{a.nama}</td>
                <td>{formatCurrency(a.jumlah)}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-btn admin-btn--edit" onClick={() => handleEdit(a)}>✏️</button>
                    <button className="admin-btn admin-btn--delete" onClick={() => handleDelete(a.id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
            {currentData.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-muted)' }}>Belum ada data untuk tahun ini.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <APBDesModal
          title={editTarget ? 'Edit APBDes' : 'Tambah APBDes'}
          form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
