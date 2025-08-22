import { useEffect, useState } from "react";
import { useSelection } from "../state/SelectionContext";

function Recap() {
  const { selectedProv } = useSelection(); // 🔥 baca dari context
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // kalau ada provinsi dipilih → ambil data provinsi
    // kalau tidak ada → ambil data nasional
    const url = selectedProv?.kode_pro
      ? `http://localhost:5000/api/wilayah/provinsi/${selectedProv.kode_pro}`
      : "http://localhost:5000/api/wilayah/nasional";

    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setData(null);
        setLoading(false);
      });
  }, [selectedProv]); 

  if (loading) return <p>⏳ Loading data...</p>;
  if (!data) return <p>🚫 Data tidak ada</p>;

  const recapItems = [
    { title: "Total Revitalisasi Sekolah", value: data.totalRevitalisasi },
    { title: "Total Anggaran Revitalisasi", value: data.totalAnggaran, isCurrency: true },

    { title: "Revitalisasi Sekolah PAUD", value: data.totalPaud },
    { title: "Anggaran Revitalisasi Sekolah PAUD", value: data.anggaranPaud, isCurrency: true },

    { title: "Revitalisasi Sekolah SD", value: data.totalSd },
    { title: "Anggaran Revitalisasi Sekolah SD", value: data.anggaranSd, isCurrency: true },

    { title: "Revitalisasi Sekolah SMP", value: data.totalSmp },
    { title: "Anggaran Revitalisasi Sekolah SMP", value: data.anggaranSmp, isCurrency: true },

    { title: "Revitalisasi Sekolah SMA", value: data.totalSma },
    { title: "Anggaran Revitalisasi Sekolah SMA", value: data.anggaranSma, isCurrency: true },
  ];

  return (
    <div>
      <h4>
        {selectedProv
          ? `Data Revitalisasi di Provinsi: ${selectedProv.nama} `
          : "Nasional"}
      </h4>

      <div className="recap-grid">
        {recapItems.map((item, i) => (
          <div key={i} className="recap-item">
            <h5>{item.title}</h5>
            <p>
              {item.isCurrency
                ? `Rp ${item.value?.toLocaleString("id-ID") || 0}`
                : item.value?.toLocaleString("id-ID") || 0}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recap;
