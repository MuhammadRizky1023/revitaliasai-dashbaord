import { useLocation, useParams } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, LineChart, Line
} from "recharts";

function formatRupiah(value) {
  if (!value) return "Rp 0";
  return "Rp " + value.toLocaleString("id-ID");
}

function DetailKabupaten() {
  const { state } = useLocation(); // 👈 data dari navigate
  const { kode } = useParams();

  // kalau user buka langsung /detail/xxx tanpa klik tabulasi, state bisa kosong
  if (!state) return <p>🚫 Data tidak tersedia. Harus dari Tabulasi</p>;

  const chartData = state.detail.map((d) => ({
    name: d.bentuk,
    jumlah: d.jumlah,
    anggaran:
      typeof d.anggaran === "string"
        ? parseInt(d.anggaran.replace(/[ ,]/g, "")) || 0
        : d.anggaran,
  }));

  return (
    <div style={{ padding: 20 }}>
      <h2>Detail Kabupaten {state.nama}</h2>

      {/* 1. Jumlah Revitalisasi */}
      <h4>Jumlah Revitalisasi Sekolah per Jenjang</h4>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="jumlah" fill="#2980b9" />
        </BarChart>
      </ResponsiveContainer>

      {/* 2. Anggaran */}
      <h4>Total Anggaran Revitalisasi per Jenjang</h4>
      <ResponsiveContainer width="100%" height={550}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={formatRupiah} />
          <Tooltip formatter={(v) => formatRupiah(v)} />
          <Legend />
          <Bar dataKey="anggaran" fill="#2980b9" name="Anggaran (Rp)" />
        </BarChart>
      </ResponsiveContainer>

      {/* 3. Kombinasi */}
      <h4>Revitalisasi Sekolah & Anggaran per Jenjang</h4>
      <ResponsiveContainer width="100%" height={550}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" tickFormatter={formatRupiah} orientation="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip
            formatter={(value, name) =>
              name === "anggaran" ? formatRupiah(value) : value
            }
          />
          <Legend />
          <Bar yAxisId="left" dataKey="anggaran" fill="#2980b9" name="Anggaran (Rp)" />
          <Line yAxisId="right" type="monotone" dataKey="jumlah" stroke="#e74c3c" name="Jumlah Revitalisasi" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DetailKabupaten;
