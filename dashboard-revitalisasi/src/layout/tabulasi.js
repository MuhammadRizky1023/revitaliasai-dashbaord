import { useEffect, useState } from "react";
import { useSelection } from "../state/SelectionContext";
import { getAllProvinsi, getKabupaten } from "../services/api";
import { useNavigate } from "react-router-dom"; // 👉 kalau pakai React Router

function Tabulasi() {
  const { selectedProv } = useSelection();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const defaultProvinsi = ["ACEH", "BALI", "BANTEN"];

  useEffect(() => {
    setLoading(true);

    if (selectedProv?.kode_pro) {
      getKabupaten()
        .then((res) => {
          const filtered = res.data.filter(
            (kab) => kab.kode_pro === selectedProv.kode_pro
          );

          const formatted = filtered.map((kab) => ({
            id: kab.kode_kab, // 👉 penting untuk detail
            nama: kab.nama_wilayah,
            detail: [
              { bentuk: "PAUD", jumlah: kab.Jml_rev_paud, anggaran: kab.anggaran_rev_paud },
              { bentuk: "SD", jumlah: kab.Jml_revi_sd, anggaran: kab.anggaran_rev_sd },
              { bentuk: "SMP", jumlah: kab.Jml_rev_smp, anggaran: kab.anggaran_rev_smp },
              { bentuk: "SMA", jumlah: kab.Jml_rev_sma, anggaran: kab.anggaran_rev_sma },
            ],
          }));

          setData(formatted);
        })
        .catch((err) => {
          console.error("Error getKabupaten:", err);
          setData([]);
        })
        .finally(() => setLoading(false));
    } else {
      getAllProvinsi()
        .then((res) => {
          const provinsiList = res.data
            .filter((prov) => defaultProvinsi.includes(prov.provinsi.toUpperCase()))
            .map((prov) => ({
              id: prov.kode_pro,
              nama: prov.provinsi,
              detail: [
                { bentuk: "PAUD", jumlah: prov.PAUD?.jumlah, anggaran: prov.PAUD?.anggaran },
                { bentuk: "SD", jumlah: prov.SD?.jumlah, anggaran: prov.SD?.anggaran },
                { bentuk: "SMP", jumlah: prov.SMP?.jumlah, anggaran: prov.SMP?.anggaran },
                { bentuk: "SMA", jumlah: prov.SMA?.jumlah, anggaran: prov.SMA?.anggaran },
              ],
            }));
          setData(provinsiList);
        })
        .catch((err) => {
          console.error("Error getAllProvinsi:", err);
          setData([]);
        })
        .finally(() => setLoading(false));
    }
  }, [selectedProv]);

  if (loading) return <p>⏳ Loading...</p>;
  if (!data.length) return <p>🚫 Data tidak ada</p>;

  return (
    <div>
      <h4>
        {selectedProv?.nama
          ? `Tabel Revitalisasi Sekolah Berdasarkan Kabupaten/Kota - ${selectedProv.nama}`
          : "Tabel Revitalisasi Sekolah Berdasarkan Provinsi (Aceh, Bali, Banten)"}
      </h4>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>{selectedProv?.kode_pro ? "Kabupaten/Kota" : "Provinsi"}</th>
            <th>Bentuk Pendidikan</th>
            <th>Banyak Sekolah</th>
            <th>Anggaran</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) =>
            row.detail?.map((det, j) => (
              <tr key={`${i}-${j}`}>
                {j === 0 && <td rowSpan={row.detail.length}>{i + 1}</td>}
                {j === 0 && (
                  <td
                    rowSpan={row.detail.length}
                    style={{ cursor: "pointer", textDecoration: "none" }}
                    onClick={() => navigate(`/detail/${row.id}`, { state: row })}

                  >
                    {row.nama}
                  </td>
                )}
                <td>{det.bentuk}</td>
                <td>{det.jumlah?.toLocaleString("id-ID") || 0}</td>
                <td>
                  Rp{" "}
                  {typeof det.anggaran === "string"
                    ? det.anggaran.trim()
                    : det.anggaran?.toLocaleString("id-ID") || 0}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Tabulasi;
