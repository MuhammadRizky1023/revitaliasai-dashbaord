const mongoose = require("mongoose");

const wilayahSchema = new mongoose.Schema({
  kode_pro: Number,
  kode_kab: Number,
  nama_wilayah: String,
  tingkat_label: String,

  Jml_rev_paud: Number,
  Jml_revi_sd: Number,
  Jml_rev_smp: Number,
  Jml_rev_sma: Number,
  total_jml_rev_sekolah: Number,

  anggaran_rev_paud: String, 
  anggaran_rev_sd: String,
  anggaran_rev_smp: String,
  anggaran_rev_sma: String,
  total_anggaran_rev: String,
}, { collection: "data-source" } );


module.exports = mongoose.model("Wilayah", wilayahSchema);
