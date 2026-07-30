import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

/* ============================================
   ADMIN CONTEXT — Desa Poncoruso
   Auth (local) + CRUD state (Supabase)
   ============================================ */

const AdminContext = createContext(null);

const ADMIN_CREDENTIALS = { username: 'admin', password: 'poncoruso2025' };

export function AdminProvider({ children }) {
  /* --- Auth --- */
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('admin_auth') === 'true';
  });

  /* --- Data State (Phase 1) --- */
  const [beritaData, setBeritaData] = useState([]);
  const [wisataData, setWisataData] = useState([]);
  const [galeriData, setGaleriData] = useState([]);
  
  /* --- Data State (Phase 2) --- */
  const [pemerintahanData, setPemerintahanData] = useState([]);
  const [demografiData, setDemografiData] = useState([]);
  const [demografiEducationData, setDemografiEducationData] = useState([]);
  const [demografiJobData, setDemografiJobData] = useState([]);
  const [demografiReligionData, setDemografiReligionData] = useState([]);
  const [demografiRwData, setDemografiRwData] = useState([]);
  const [demografiSummaryData, setDemografiSummaryData] = useState([]);
  const [layananData, setLayananData] = useState([]);
  const [umkmData, setUmkmData] = useState([]);
  const [apbdesData, setApbdesData] = useState([]);

  const [loading, setLoading] = useState(true);

  /* --- Fetch Data from Supabase --- */
  const fetchData = async () => {
    setLoading(true);
    try {
      const [
        beritaRes, wisataRes, galeriRes,
        pemerintahanRes, demografiRes, demografiEducationRes, demografiJobRes, demografiReligionRes, demografiRwRes, demografiSummaryRes, layananRes, umkmRes, apbdesRes
      ] = await Promise.all([
         supabase.from('berita').select('*').order('created_at', { ascending: false }),
         supabase.from('wisata').select('*').order('created_at', { ascending: false }),
         supabase.from('galeri').select('*').order('created_at', { ascending: false }),
         
         supabase.from('pemerintahan').select('*').order('urutan', { ascending: true }),
         supabase.from('demografi').select('*').order('created_at', { ascending: false }),
         supabase.from('demografi_education').select('*').order('id', { ascending: true }),
         supabase.from('demografi_job').select('*').order('id', { ascending: true }),
         supabase.from('demografi_religion').select('*').order('id', { ascending: true }),
         supabase.from('demografi_rw').select('*').order('id', { ascending: true }),
         supabase.from('demografi_summary').select('*').order('id', { ascending: true }),
         supabase.from('layanan_publik').select('*').order('created_at', { ascending: false }),
         supabase.from('umkm').select('*').order('created_at', { ascending: false }),
         supabase.from('apbdes').select('*').order('created_at', { ascending: false })
      ]);

      if (beritaRes.data) setBeritaData(beritaRes.data);
      if (wisataRes.data) setWisataData(wisataRes.data);
      if (galeriRes.data) setGaleriData(galeriRes.data);
      
      if (pemerintahanRes.data) setPemerintahanData(pemerintahanRes.data);
      if (demografiRes.data) setDemografiData(demografiRes.data);
      if (demografiEducationRes.data) setDemografiEducationData(demografiEducationRes.data);
      if (demografiJobRes.data) setDemografiJobData(demografiJobRes.data);
      if (demografiReligionRes.data) setDemografiReligionData(demografiReligionRes.data);
      if (demografiRwRes.data) setDemografiRwData(demografiRwRes.data);
      if (demografiSummaryRes.data) setDemografiSummaryData(demografiSummaryRes.data);
      if (layananRes.data) setLayananData(layananRes.data);
      if (umkmRes.data) setUmkmData(umkmRes.data);
      if (apbdesRes.data) setApbdesData(apbdesRes.data);

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* --- Auth Actions --- */
  const login = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_auth');
  };

  /* ============================================
     CRUD ACTIONS
     ============================================ */
     
  /* --- Helper Factory for CRUD --- */
  // Create generic async CRUD functions to reduce boilerplate
  const createActions = (table, setter) => ({
    add: async (item) => {
      const { data, error } = await supabase.from(table).insert([item]).select();
      if (error) throw error;
      if (table === 'pemerintahan') {
        setter((prev) => [...prev, data[0]].sort((a, b) => a.urutan - b.urutan));
      } else {
        setter((prev) => [data[0], ...prev]);
      }
      return data[0];
    },
    update: async (id, item) => {
      const { data, error } = await supabase.from(table).update(item).eq('id', id).select();
      if (error) throw error;
      setter((prev) => {
        const next = prev.map((x) => (x.id === id ? data[0] : x));
        return table === 'pemerintahan' ? next.sort((a, b) => a.urutan - b.urutan) : next;
      });
      return data[0];
    },
    remove: async (id) => {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      setter((prev) => prev.filter((x) => x.id !== id));
    }
  });

  const beritaActions = createActions('berita', setBeritaData);
  const wisataActions = createActions('wisata', setWisataData);
  const galeriActions = createActions('galeri', setGaleriData);
  const pemerintahanActions = createActions('pemerintahan', setPemerintahanData);
  const demografiActions = createActions('demografi', setDemografiData);
  const demografiEducationActions = createActions('demografi_education', setDemografiEducationData);
  const demografiJobActions = createActions('demografi_job', setDemografiJobData);
  const demografiReligionActions = createActions('demografi_religion', setDemografiReligionData);
  const demografiSummaryActions = createActions('demografi_summary', setDemografiSummaryData);
  const layananActions = createActions('layanan_publik', setLayananData);
  const umkmActions = createActions('umkm', setUmkmData);
  const apbdesActions = createActions('apbdes', setApbdesData);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        loading,
        fetchData,
        
        // Phase 1
        beritaData,
        addBerita: beritaActions.add,
        updateBerita: beritaActions.update,
        deleteBerita: beritaActions.remove,
        
        wisataData,
        addWisata: wisataActions.add,
        updateWisata: wisataActions.update,
        deleteWisata: wisataActions.remove,
        
        galeriData,
        addGaleri: galeriActions.add,
        updateGaleri: galeriActions.update,
        deleteGaleri: galeriActions.remove,

        // Phase 2
        pemerintahanData,
        addPemerintahan: pemerintahanActions.add,
        updatePemerintahan: pemerintahanActions.update,
        deletePemerintahan: pemerintahanActions.remove,

        demografiData,
        addDemografi: demografiActions.add,
        updateDemografi: demografiActions.update,
        deleteDemografi: demografiActions.remove,

        demografiEducationData,
        addDemografiEducation: demografiEducationActions.add,
        updateDemografiEducation: demografiEducationActions.update,
        deleteDemografiEducation: demografiEducationActions.remove,

        demografiJobData,
        addDemografiJob: demografiJobActions.add,
        updateDemografiJob: demografiJobActions.update,
        deleteDemografiJob: demografiJobActions.remove,

        demografiReligionData,
        addDemografiReligion: demografiReligionActions.add,
        updateDemografiReligion: demografiReligionActions.update,
        deleteDemografiReligion: demografiReligionActions.remove,

        demografiRwData,
        demografiSummaryData,
        addDemografiSummary: demografiSummaryActions.add,
        updateDemografiSummary: demografiSummaryActions.update,
        deleteDemografiSummary: demografiSummaryActions.remove,

        layananData,
        addLayanan: layananActions.add,
        updateLayanan: layananActions.update,
        deleteLayanan: layananActions.remove,

        umkmData,
        addUmkm: umkmActions.add,
        updateUmkm: umkmActions.update,
        deleteUmkm: umkmActions.remove,

        apbdesData,
        addApbdes: apbdesActions.add,
        updateApbdes: apbdesActions.update,
        deleteApbdes: apbdesActions.remove,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}

