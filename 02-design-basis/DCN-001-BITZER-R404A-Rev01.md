# TIM1000-DCN-001 — Coordinated selection basis Rev.01
10 Desember 2026 | Design development / procurement enquiry | NOT FOR CONSTRUCTION
Informasi pemilik proyek: BITZER dan R404A. Kandidat yang dipilih untuk rekonstruksi adalah 4EES-4Y-40S; bukan identifikasi model mesin foto. Dokumen ini mengendalikan perubahan Rev.00; data lama yang bertentangan tidak boleh digunakan untuk procurement atau gambar final. Register seleksi menyatakan CANDIDATE (tipe pilihan untuk RFQ), FAMILY (seri pilihan, kode ukuran belum final), CUSTOM (komponen fabrikasi khusus), HOLD (belum release).

## Design changes
- R404A menggantikan R449A. POE BITZER BSE32; oil charge katalog 2 L termasuk delivery. Konfirmasi refrigeran baru sesuai aturan dan availability lokal sebelum pembelian.
- 26 tube ID32 mm, bore target 12 mm, active length 1200 mm. Tata letak 5 baris 5/5/6/5/5 pada pitch 65 mm; detail pressure boundary dan tubesheet dari OEM. 55 cycle/day, 20 min freeze, 3 harvest, 1 reset. Yield target desain 95%.
- Gross 19.774 kg/cycle, net 1033.196 kg/day. Beban produk 7.631 kW, allowance 20% menghasilkan 9.157 kW; allowance belum memvalidasi beban air sisa dan harvest.
- 4EES-4Y-40S, 400 V 3ph 50 Hz, 22.72 m³/h, 93 kg, suction 28 mm/1-1/8 in, discharge 16 mm/5/8 in. Max operating current 12.2 A, locked rotor 53.5 A, maximum input 6.9 kW according to 2023 BITZER software output. Actual nameplate governs.
- Bilinear interpolation at Te -12/Tc45, suction gas 20 C, zero subcooling: Q ~10.68 kW, power ~5.13 kW, Qc ~15.81 kW. This is a screening result, not a validated plant duty: useful suction superheat, actual TXV and operating envelope need fresh OEM selection. At Te -15/Tc50 Q=8.39 kW, below target. Verify worst-case ambient and warm-start/harvest conditions.
- Condenser target 20 kW at 35 C ambient/45 C condensing (10 K); LU-VE SHVN family candidate, exact model requires OEM selection at 10 K. Nominal rating at 15 K is not equivalent. Separate condenser bay / remote mounting permitted; revise 1500×900×2300 GA after actual equipment dimensions. Fan count and motor power depend on selected condenser. No old 13 kW or 0.55 kW fan basis used for release.
- Pump Grundfos CM3-2 stainless candidate, 0.46 kW catalog; verify 2 m³/h operating point at actual system curve, hygienic suitability and flow regulation. Cutter SEW gearmotor 0.37 kW family; speed, torque, gearbox and flange require cutter design.
- PLC Schneider TM221CE40T 24 DI/16 DO plus TM3AI4 4 analog current/voltage inputs; HMI HMIST6400 7 inch. Add 3 motor feedback DI and 2 pressure AI, gives 19 DI/10 DO/4 AI assigned; available 5 DI/6 DO/0 external AI spare. Two built-in voltage inputs not counted. Add TM3AI4 if spare current channels required. Physical addresses depend on configured PLC.
- GA three-view A2 1:10 or A3 1:20; choose A2 1:10 subject to layout test. Panel 800H×600W×300D concept (verify thermals and footprint); no existing panel coordinates carry forward without layout check.
- Cost Rev.00 Rp245144250 is archived comparator; no claim revised prices or BOQ. RFQ and quantity takeoff required. Exclude double count of compressor factory accessories and purchased packages.

## OEM references
https://www.bitzer.de/us/us/reciprocating-compressors/ecoline/
https://www.hosbv.com/data/specifications/15658_Bitzer%204EES-4Y-40S%20Specifications.pdf
https://www.se.com/id/id/product/TM221CE40T/
https://www.se.com/id/en/product/TM3AI4/
https://www.se.com/id/en/product/HMIST6400/
https://designcenter.danfoss.com/products/climate-solutions-for-cooling/valves/expansion-valves/thermostatic-expansion-valves--parts-program-/te-5---te-55
https://designcenter.danfoss.com/products/p/023Z5067
https://designcenter.danfoss.com/products/climate-solutions-for-cooling/sight-glasses/sight-glasses/sg---sgp/p/014-0183
https://www.lenntech.com/grundfos/CMBASIS/96961023/CM3-2-A-R-I-E-AQQE.html

## Release gate
No purchase of pressure/safety items or fabrication/energization until exact models and OEM performance, vessel code, mechanical loads, safety risk assessment, electrical protective coordination, refrigerant legal/supply check, hygienic review, tested controls and signed drawings are available. No pressure relief setpoint, charge mass or safety wiring settings inferred.
