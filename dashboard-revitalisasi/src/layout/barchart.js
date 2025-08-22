import React, { useEffect, useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  ResponsiveContainer,
  YAxis,
} from "recharts";
import { useSelection } from "../state/SelectionContext";
import { getAllProvinsi, getKabupaten } from "../services/api";

function DashBarChart() {
  const { selectedProv } = useSelection();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    if (selectedProv?.kode_pro) {
      getKabupaten()
        .then((res) => {
          const filtered = res.data.filter(
            (kab) => kab.kode_pro === selectedProv.kode_pro
          );

          const formatted = filtered.map((kab) => ({
            prov: kab.nama_wilayah,
            sekolah: kab.total_jml_rev_sekolah,
            persen: 0, // bisa dihitung kalau ada field persentase
          }));

          setData(formatted);
        })
        .catch((err) => {
          console.error("Error getKabupaten:", err);
          setData([]);
        })
        .finally(() => setLoading(false));
    } else {
      // 👉 default → tampilkan semua provinsi
      getAllProvinsi()
        .then((res) => {
          const formatted = res.data.map((prov) => ({
            prov: prov.provinsi,
            sekolah: prov.totalRevitalisasi,
            persen: (
              (prov.totalRevitalisasi / res.data.reduce((a, b) => a + b.totalRevitalisasi, 0)) *
              100
            ).toFixed(2),
          }));

          setData(formatted);
        })
        .catch((err) => {
          console.error("Error getAllProvinsi:", err);
          setData([]);
        })
        .finally(() => setLoading(false));
    }
  }, [selectedProv]);

  if (loading) return <p>⏳ Loading Chart...</p>;
  if (!data.length) return <p>🚫 Data chart tidak ada</p>;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h4 style={{ textAlign: "center" }}>
        Banyaknya Revitalisasi Sekolah{" "}
        {selectedProv?.nama
          ? `berdasarkan Kabupaten/Kota di ${selectedProv.nama}`
          : "berdasarkan Provinsi"}
      </h4>
      <ResponsiveContainer>
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="prov"
            angle={-45}
            textAnchor="end"
            interval={0}
            height={100}
          />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Bar yAxisId="left" dataKey="sekolah" fill="#f39c12">
            <LabelList dataKey="sekolah" position="top" />
          </Bar>
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="persen"
            stroke="#2c3e50"
            strokeWidth={2}
          >
            <LabelList dataKey="persen" position="top" formatter={(v) => `${v}%`} />
          </Line>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DashBarChart;
