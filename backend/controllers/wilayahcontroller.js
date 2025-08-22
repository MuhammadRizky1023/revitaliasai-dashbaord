const Wilayah = require("../models/Wilayah");
const provinsiMap = require("../utils/provinsiMap");

const toIntClean = (field) => ({
  $toInt: {
    $replaceAll: {
      input: { $trim: { input: field } },
      find: ",",
      replacement: "",
    },
  },
});

// ✅ 1. Nasional (agregasi semua kabupaten)
const getNasional = async (req, res) => {
  try {
    const summary = await Wilayah.aggregate([
      { $match: { tingkat_label: "kabupaten" } },
      {
        $group: {
          _id: null,
          totalRevitalisasi: {
            $sum: {
              $add: [
                { $toInt: "$Jml_rev_paud" },
                { $toInt: "$Jml_revi_sd" },
                { $toInt: "$Jml_rev_smp" },
                { $toInt: "$Jml_rev_sma" },
              ],
            },
          },
          totalPaud: { $sum: { $toInt: "$Jml_rev_paud" } },
          totalSd: { $sum: { $toInt: "$Jml_revi_sd" } },
          totalSmp: { $sum: { $toInt: "$Jml_rev_smp" } },
          totalSma: { $sum: { $toInt: "$Jml_rev_sma" } },

          totalAnggaran: {
            $sum: {
              $add: [
                toIntClean("$anggaran_rev_paud"),
                toIntClean("$anggaran_rev_sd"),
                toIntClean("$anggaran_rev_smp"),
                toIntClean("$anggaran_rev_sma"),
              ],
            },
          },
          anggaranPaud: { $sum: toIntClean("$anggaran_rev_paud") },
          anggaranSd: { $sum: toIntClean("$anggaran_rev_sd") },
          anggaranSmp: { $sum: toIntClean("$anggaran_rev_smp") },
          anggaranSma: { $sum: toIntClean("$anggaran_rev_sma") },
        },
      },
    ]);

    res.json(summary[0] || {});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ 2.  mengambil semua provinsi
const getAllProvinsi = async (req, res) => {
  try {
      const result = await Wilayah.aggregate([
        { $match: { tingkat_label: "kabupaten" } }, // ambil semua kabupaten
        {
          $group: {
            _id: "$kode_pro",
            totalPAUD: { $sum: "$Jml_rev_paud" },
            totalSD: { $sum: "$Jml_revi_sd" },
            totalSMP: { $sum: "$Jml_rev_smp" },
            totalSMA: { $sum: "$Jml_rev_sma" },
            anggaranPAUD: { $sum: toIntClean("$anggaran_rev_paud") },
            anggaranSD: { $sum: toIntClean("$anggaran_rev_sd") },
            anggaranSMP: { $sum: toIntClean("$anggaran_rev_smp") },
            anggaranSMA: { $sum: toIntClean("$anggaran_rev_sma") },
          },
        },
        { $sort: { _id: 1 } },
      ]);
  
      // Map hasil agregasi ke format API
      const formatted = result.map((p) => {
        const totalRev = p.totalPAUD + p.totalSD + p.totalSMP + p.totalSMA;
        const totalAnggaran = p.anggaranPAUD + p.anggaranSD + p.anggaranSMP + p.anggaranSMA;
  
        return {
          kode_pro: p._id,
          provinsi: provinsiMap[p._id] || "Provinsi tidak diketahui",
          totalRevitalisasi: totalRev,
          PAUD: { jumlah: p.totalPAUD, anggaran: p.anggaranPAUD },
          SD: { jumlah: p.totalSD, anggaran: p.anggaranSD },
          SMP: { jumlah: p.totalSMP, anggaran: p.anggaranSMP },
          SMA: { jumlah: p.totalSMA, anggaran: p.anggaranSMA },
          totalAnggaranRevitalisasi: totalAnggaran,
        };
      });
  
      res.json(formatted);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server Error" });
    }
  };

// ✅ 3. mencari provinsi bedasarkan Kode
const getProvinsiByCode = async (req, res) => {
  
  try {
    const { kode_pro } = req.params;
    const kode = parseInt(kode_pro);

    // Ambil semua kabupaten di provinsi
    const kabupaten = await Wilayah.find({
      kode_pro: kode,
      tingkat_label: "kabupaten",
    });

    if (kabupaten.length === 0)
      return res.status(404).json({ message: "Data provinsi tidak ditemukan" });

    // Hitung total revitalisasi dan anggaran
    let totalPAUD = 0,
      totalSD = 0,
      totalSMP = 0,
      totalSMA = 0;
    let anggaranPAUD = 0,
      anggaranSD = 0,
      anggaranSMP = 0,
      anggaranSMA = 0;

    kabupaten.forEach((k) => {
      totalPAUD += k.Jml_rev_paud || 0;
      totalSD += k.Jml_revi_sd || 0;
      totalSMP += k.Jml_rev_smp || 0;
      totalSMA += k.Jml_rev_sma || 0;

      anggaranPAUD += Number((k.anggaran_rev_paud || "0").replace(/,/g, "").trim());
      anggaranSD += Number((k.anggaran_rev_sd || "0").replace(/,/g, "").trim());
      anggaranSMP += Number((k.anggaran_rev_smp || "0").replace(/,/g, "").trim());
      anggaranSMA += Number((k.anggaran_rev_sma || "0").replace(/,/g, "").trim());
    });

    const totalRevSekolah = totalPAUD + totalSD + totalSMP + totalSMA;
    const totalAnggaranRev = anggaranPAUD + anggaranSD + anggaranSMP + anggaranSMA;

    res.json({
      provinsi: provinsiMap[kode] || "Provinsi tidak diketahui",
      totalRevitalisasi: totalRevSekolah,
      totalPaud: totalPAUD,
      anggaranPaud: anggaranPAUD,
      PAUD: { jumlah: totalPAUD, anggaran: anggaranPAUD },
      SD: { jumlah: totalSD, anggaran: anggaranSD },
      totalSd: totalSD,
      anggaranSd: anggaranSD,
      SMP: { jumlah: totalSMP, anggaran: anggaranSMP },
      totalSmp: totalSMP,
      anggaranSmp: anggaranSMP,
      SMA: { jumlah: totalSMA, anggaran: anggaranSMA },
      totalSma: totalSMA,
      anggaranSma: anggaranSMA,
      totalAnggaran: totalAnggaranRev,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};



// ✅ 4. semua kabupaten kota
const getKabupatenKota = async (req, res) => {
  try {
    const kabupaten = await Wilayah.aggregate([
      { $match: { tingkat_label: "kabupaten" } },
      {
        $addFields: {
          total_jml_rev_sekolah: {
            $add: ["$Jml_rev_paud", "$Jml_revi_sd", "$Jml_rev_smp", "$Jml_rev_sma"]
          },
          total_anggaran_rev: {
            $add: [
              {
                $toInt: {
                  $replaceAll: {
                    input: { $replaceAll: { input: "$anggaran_rev_paud", find: " ", replacement: "" } },
                    find: ",",
                    replacement: ""
                  }
                }
              },
              {
                $toInt: {
                  $replaceAll: {
                    input: { $replaceAll: { input: "$anggaran_rev_sd", find: " ", replacement: "" } },
                    find: ",",
                    replacement: ""
                  }
                }
              },
              {
                $toInt: {
                  $replaceAll: {
                    input: { $replaceAll: { input: "$anggaran_rev_smp", find: " ", replacement: "" } },
                    find: ",",
                    replacement: ""
                  }
                }
              },
              {
                $toInt: {
                  $replaceAll: {
                    input: { $replaceAll: { input: "$anggaran_rev_sma", find: " ", replacement: "" } },
                    find: ",",
                    replacement: ""
                  }
                }
              }
            ]
          }
        }
      },
      { $sort: { kode_pro: 1, kode_kab: 1 } }
    ]);

    res.json(kabupaten);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ 4. mencari kabupaten bedasarkan nama
// controller
const getKabupatenByKode = async (req, res) => {
  try {
    const { kode } = req.params;
    const kabupaten = await Wilayah.findOne({
      tingkat_label: "kabupaten",
      kode_wilayah: kode
    });

    if (!kabupaten) {
      return res.status(404).json({ message: "Kabupaten tidak ditemukan" });
    }

    res.json(kabupaten);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};



module.exports = {
  getNasional,
  getAllProvinsi,
  getProvinsiByCode,
  getKabupatenKota,
  getKabupatenByKode
};
