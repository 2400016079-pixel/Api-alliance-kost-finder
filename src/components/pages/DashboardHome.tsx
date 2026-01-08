import { 
  Users, 
  Bed, 
  Wallet, 
  AlertCircle 
} from "lucide-react";
import { useData } from "../../context/DataContext"; // <--- PENTING: Import ini

// Komponen Kartu Statistik (Kecil)
const StatCard = ({ icon: Icon, label, value, subtext, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
        <p className="text-xs text-gray-500 mt-1">{subtext}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
);

export default function DashboardHome() {
  // AMBIL DATA DARI CONTEXT (PUSAT DATA)
  const { listPembayaran, listPenghuni } = useData();

  // Hitung Data Statistik Sederhana
  const totalPenghuni = listPenghuni.length;
  const belumLunas = listPembayaran.filter(p => p.status !== 'Lunas').length;

  return (
    <div className="p-6 space-y-6">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Selamat datang kembali, berikut ringkasan kost Anda hari ini.</p>
      </div>

      {/* STATISTIK CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Wallet}
          label="Total Pendapatan"
          value="Rp 15.250.000"
          subtext="+12% dari bulan lalu"
          color="bg-emerald-500"
        />
        <StatCard 
          icon={Bed}
          label="Kamar Terisi"
          value={`${totalPenghuni} / 20`}
          subtext="Update Realtime"
          color="bg-blue-500"
        />
        <StatCard 
          icon={Users}
          label="Total Penghuni"
          value={`${totalPenghuni} Orang`}
          subtext="+ Penghuni baru"
          color="bg-purple-500"
        />
        <StatCard 
          icon={AlertCircle}
          label="Tagihan Belum Lunas"
          value={`${belumLunas} Orang`}
          subtext="Perlu ditagih segera"
          color="bg-orange-500"
        />
      </div>

      {/* TABEL PEMBAYARAN TERAKHIR */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-4 text-gray-800">Pembayaran Terakhir</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold">
              <tr>
                <th className="px-4 py-3">Nama Penghuni</th>
                <th className="px-4 py-3">Kamar</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Jumlah</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* LOOPING DATA DARI CONTEXT DI SINI */}
              {listPembayaran.length > 0 ? (
                listPembayaran.map((bayar) => (
                  <tr key={bayar.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">{bayar.nama}</td>
                    <td className="px-4 py-3">{bayar.kamar}</td>
                    <td className="px-4 py-3">{bayar.tanggal}</td>
                    <td className="px-4 py-3">{bayar.jumlah}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        bayar.status === 'Lunas' ? 'bg-emerald-100 text-emerald-700' :
                        bayar.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {bayar.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    Belum ada data pembayaran. Tambah penghuni baru untuk melihat data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}