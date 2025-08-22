import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useSelection } from "../state/SelectionContext";
import { getAllProvinsi, getKabupaten } from "../services/api";

const COLORS = ["#2980b9", "#f39c12", "#27ae60", "#e74c3c"];


const formatRupiah = (value) => "Rp " + value.toLocaleString("id-ID");

function DashPieChart() {
  const { selectedProv } = useSelection();
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (selectedProv?.kode_pro) {
      // 👉 Ambil detail provinsi yang dipilih
      getAllProvinsi()
        .then((res) => {
          const prov = res.data.find((p) => p.kode_pro === selectedProv.kode_pro);
          if (prov) {
            const provData = [
              { name: "PAUD", value: prov.PAUD.anggaran },
              { name: "SD", value: prov.SD.anggaran },
              { name: "SMP", value: prov.SMP.anggaran },
              { name: "SMA", value: prov.SMA.anggaran },
            ];
            setData(provData);
            setTotal(prov.totalAnggaranRevitalisasi);
          }
        })
        .catch((err) => console.error("Error getAllProvinsi:", err));
    } else {
      // 👉 Default: total nasional
      getAllProvinsi()
        .then((res) => {
          const nasional = res.data.reduce(
            (acc, cur) => ({
              PAUD: acc.PAUD + cur.PAUD.anggaran,
              SD: acc.SD + cur.SD.anggaran,
              SMP: acc.SMP + cur.SMP.anggaran,
              SMA: acc.SMA + cur.SMA.anggaran,
              total: acc.total + cur.totalAnggaranRevitalisasi,
            }),
            { PAUD: 0, SD: 0, SMP: 0, SMA: 0, total: 0 }
          );

          const nasionalData = [
            { name: "PAUD", value: nasional.PAUD },
            { name: "SD", value: nasional.SD },
            { name: "SMP", value: nasional.SMP },
            { name: "SMA", value: nasional.SMA },
          ];

          setData(nasionalData);
          setTotal(nasional.total);
        })
        .catch((err) => console.error("Error getAllProvinsi:", err));
    }
  }, [selectedProv]);

  if (!data.length) return <p>🚫 Data pie chart tidak ada</p>;

  return (
    <div style={{ width: "100%", textAlign: "center", height: 500 }}>
      <h4>
        Anggaran Revitalisasi Sekolah{" "}
        {selectedProv?.nama
          ? `Berdasarkan Bentuk Pendidikan di ${selectedProv.nama}`
          : "Berdasarkan Bentuk Pendidikan Nasional"}
      </h4>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={100}
            outerRadius={150}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent, value }) =>
              `${name}: ${(percent * 100).toFixed(2)}%\n${formatRupiah(value)}`
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [formatRupiah(value), name]} />
          <Legend />
          {/* Total di tengah */}
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={16}
            fontWeight="bold"
          >
            {formatRupiah(total)}
          </text>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DashPieChart;
