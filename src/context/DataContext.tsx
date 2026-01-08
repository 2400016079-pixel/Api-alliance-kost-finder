import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// --- TIPE DATA ---
export interface Penghuni {
  id: string;
  name: string;
  gender: string;
  phone: string;
  email: string;
  kostId: string;
  roomNumber: string;
  checkInDate: string;
  status: string;
}

export interface Pembayaran {
  id: string;
  nama: string;
  kamar: string;
  tanggal: string;
  jumlah: string;
  status: 'Lunas' | 'Pending' | 'Gagal';
}

interface NewPenghuniInput {
  name: string;
  gender: string;
  phone: string;
  email: string;
  kostId: string;
  roomNumber: string;
  checkInDate: string;
}

interface DataContextType {
  listPenghuni: Penghuni[];
  listPembayaran: Pembayaran[];
  tambahPenghuni: (data: NewPenghuniInput) => Promise<void>; 
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// ✅ UPDATE: URL BARU (Saya asumsikan endpointnya 'penghuni' pakai 'g')
// Jika di MockAPI kamu tulisannya 'penhuni' (tanpa g), tolong edit di website MockAPI-nya jadi 'penghuni'
const API_BASE_URL = "https://6958b0096c3282d9f1d58ade.mockapi.io"; 

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [listPenghuni, setListPenghuni] = useState<Penghuni[]>([]);
  const [listPembayaran, setListPembayaran] = useState<Pembayaran[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- AMBIL DATA (GET) ---
  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Cek apakah endpoint kamu pakai /api/v1 atau langsung
      // Kita coba fetch langsung ke /penghuni
      const resPenghuni = await fetch(`${API_BASE_URL}/penhuni`);
      const dataPenghuni = await resPenghuni.json();
      
      const resBayar = await fetch(`${API_BASE_URL}/pembayaran`);
      const dataBayar = await resBayar.json();

      if(Array.isArray(dataPenghuni)) setListPenghuni(dataPenghuni.reverse());
      if(Array.isArray(dataBayar)) setListPembayaran(dataBayar.reverse());
    } catch (error) {
      console.error("Gagal ambil data. Pastikan nama resource di MockAPI adalah 'penghuni' dan 'pembayaran'", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- TAMBAH DATA (POST) ---
  const tambahPenghuni = async (data: NewPenghuniInput) => {
    setIsLoading(true);
    try {
      // Simpan Penghuni
      await fetch(`${API_BASE_URL}/penhuni`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          gender: data.gender,
          phone: data.phone,
          email: data.email,
          kostId: data.kostId,
          roomNumber: data.roomNumber,
          checkInDate: data.checkInDate,
          status: "ACTIVE"
        })
      });

      // Simpan Tagihan Otomatis
      await fetch(`${API_BASE_URL}/pembayaran`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: data.name,
          kamar: data.roomNumber,
          tanggal: new Date().toISOString().split('T')[0],
          jumlah: "Rp 850.000",
          status: "Pending"
        })
      });

      await fetchData(); // Refresh data setelah simpan

    } catch (error) {
      console.error("Gagal simpan:", error);
      alert("Terjadi kesalahan koneksi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DataContext.Provider value={{ listPenghuni, listPembayaran, tambahPenghuni, isLoading }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData error");
  return context;
};