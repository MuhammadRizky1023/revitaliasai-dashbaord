// routes/wilayahRoutes.js
const express = require("express");
const router = express.Router();
const {
  getNasional,
  getAllProvinsi,
  getProvinsiByCode,
  getKabupatenKota,
  getKabupatenByKode
} = require("../controllers/wilayahcontroller");


router.get("/nasional", getNasional);                 
router.get("/provinsi", getAllProvinsi);        
router.get("/provinsi/:kode_pro", getProvinsiByCode);        
router.get("/kabupaten", getKabupatenKota); 
router.get("/kabupaten/:kode", getKabupatenByKode);

module.exports = router;

