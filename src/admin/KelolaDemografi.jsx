import { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const EMPTY_FORM = {
  kategori: 'Umum',
  nama: '',
  jumlah: 0,
};

function DemografiModal({ title, form, setForm, onSave, onClose }) {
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
              <label>Kategori *</label>
              <select name="kategori" value={form.kategori} onChange={handleChange}>
                <option value="Umum">Umum (Total Penduduk, Luas)</option>
                <option value="Agama">Agama</option>
                <option value="Pendidikan">Pendidikan</option>
                <option value="Pekerjaan">Pekerjaan</option>
              </select>
            </div>
            <div className="admin-form-row">
              <div className="admin-form-group">
                <label>Nama *</label>
                <input name="nama" value={form.nama} onChange={handleChange} required />
              </div>
              <div className="admin-form-group">
                <label>Jumlah *</label>
                <input type="number" name="jumlah" value={form.jumlah} onChange={handleChange} required />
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

export default function KelolaDemografi() {
  const {
    demografiData,
    demografiSummaryData,
    demografiEducationData,
    demografiJobData,
    demografiReligionData,
    addDemografi,
    updateDemografi,
    deleteDemografi,
    addDemografiEducation,
    updateDemografiEducation,
    deleteDemografiEducation,
    addDemografiJob,
    updateDemografiJob,
    deleteDemografiJob,
    addDemografiReligion,
    updateDemografiReligion,
    deleteDemografiReligion,
    updateDemografiSummary,
  } = useAdmin();

  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [editSource, setEditSource] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterKat, setFilterKat] = useState('Umum');

  const umumRows = demografiSummaryData.length
    ? [
        { id: `${demografiSummaryData[0].id}-total`, summaryId: demografiSummaryData[0].id, field: 'total_penduduk', nama: 'Total Penduduk', jumlah: demografiSummaryData[0].total_penduduk },
        { id: `${demografiSummaryData[0].id}-laki`, summaryId: demografiSummaryData[0].id, field: 'laki', nama: 'Laki-laki', jumlah: demografiSummaryData[0].laki },
        { id: `${demografiSummaryData[0].id}-perempuan`, summaryId: demografiSummaryData[0].id, field: 'perempuan', nama: 'Perempuan', jumlah: demografiSummaryData[0].perempuan },
      ]
    : [];

  let filtered = [];
  if (filterKat === 'Umum') filtered = umumRows;
  else if (filterKat === 'Pekerjaan') filtered = demografiJobData;
  else if (filterKat === 'Agama') filtered = demografiReligionData;
  else if (filterKat === 'Pendidikan') filtered = demografiEducationData;
  else filtered = demografiData.filter((d) => d.kategori === filterKat);

  const handleAdd = () => {
    if (filterKat === 'Umum') {
      alert('Untuk data Umum, silakan edit nilai yang sudah ada.');
      return;
    }
    setEditTarget(null);
    setEditSource(filterKat);
    setForm({ ...EMPTY_FORM, kategori: filterKat });
    setShowModal(true);
  };
  const handleEdit = (item) => {
    setEditTarget(item);
    setEditSource(filterKat);
    if (filterKat === 'Pekerjaan') {
      setForm({ kategori: 'Pekerjaan', nama: item.pekerjaan || item.nama, jumlah: item.jumlah || 0 });
    } else if (filterKat === 'Agama') {
      setForm({ kategori: 'Agama', nama: item.agama || item.nama, jumlah: item.jumlah || 0 });
    } else if (filterKat === 'Pendidikan') {
      setForm({ kategori: 'Pendidikan', nama: item.tingkat || item.nama, jumlah: item.jumlah || 0 });
    } else if (filterKat === 'Umum') {
      setForm({ kategori: 'Umum', nama: item.nama, jumlah: item.jumlah || 0, field: item.field });
    } else {
      setForm(item);
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (editSource === 'Pekerjaan') {
        if (editTarget) await updateDemografiJob(editTarget.id, { pekerjaan: form.nama, jumlah: form.jumlah });
        else await addDemografiJob({ tahun: 2026, pekerjaan: form.nama, jumlah: form.jumlah });
      } else if (editSource === 'Agama') {
        if (editTarget) await updateDemografiReligion(editTarget.id, { agama: form.nama, jumlah: form.jumlah });
        else await addDemografiReligion({ tahun: 2026, agama: form.nama, jumlah: form.jumlah });
      } else if (editSource === 'Pendidikan') {
        if (editTarget) await updateDemografiEducation(editTarget.id, { tahun: 2026, tingkat: form.nama, jumlah: form.jumlah });
        else await addDemografiEducation({ tahun: 2026, tingkat: form.nama, jumlah: form.jumlah });
      } else if (editSource === 'Umum') {
        if (editTarget) await updateDemografiSummary(editTarget.summaryId, { [editTarget.field]: Number(form.jumlah) });
      } else {
        if (editTarget) await updateDemografi(editTarget.id, form);
        else await addDemografi(form);
      }
      setShowModal(false);
    } catch (e) { alert(e.message); }
  };

  const handleDelete = async (id) => {
    if (filterKat === 'Umum') {
      alert('Data Umum tidak dapat dihapus di sini.');
      return;
    }
    if (!confirm('Hapus data demografi ini?')) return;
    try {
      if (filterKat === 'Pekerjaan') await deleteDemografiJob(id);
      else if (filterKat === 'Agama') await deleteDemografiReligion(id);
      else if (filterKat === 'Pendidikan') await deleteDemografiEducation(id);
      else await deleteDemografi(id);
    } catch (e) { alert(e.message); }
  };

  const tabs = ['Umum', 'Agama', 'Pendidikan', 'Pekerjaan'];

  return (
    <div>
      <div className="admin-page-header">
        <div className="admin-page-header-text">
          <h2>Kelola Demografi</h2>
          <p>Statistik penduduk dan luas desa</p>
        </div>
        <button className="admin-btn admin-btn--add" onClick={handleAdd}>+ Tambah Data</button>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setFilterKat(t)}
            style={{
              padding: '6px 16px', borderRadius: '100px', border: '1px solid',
              borderColor: filterKat === t ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.12)',
              background: filterKat === t ? 'rgba(201,168,76,0.15)' : 'transparent',
              color: filterKat === t ? '#C9A84C' : 'var(--admin-muted)', cursor: 'pointer'
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama Kategori</th>
              <th>Jumlah</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => {
              const label = d.nama || d.tingkat || d.pekerjaan || d.agama || '-';
              return (
                <tr key={d.id}>
                  <td>{label}</td>
                  <td><strong>{d.jumlah}</strong></td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-btn admin-btn--edit" onClick={() => handleEdit(d)}>✏️</button>
                      <button className="admin-btn admin-btn--delete" onClick={() => handleDelete(d.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <DemografiModal
          title={editTarget ? 'Edit Data' : 'Tambah Data'}
          form={form} setForm={setForm} onSave={handleSave} onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
