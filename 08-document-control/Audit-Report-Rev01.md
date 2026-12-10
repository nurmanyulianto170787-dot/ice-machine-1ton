# TIM1000-QA-002 | Engineering audit Rev.01
Date: 10 December 2026. Scope: repository case-studies/TIM-1000, Rev.00 source baseline, DCN-001 Rev.01, 83-row selection register, selected OEM data. Status: REVISION REQUIRED — final drafting, procurement and production HOLD. Concept study may proceed. This review does not certify physical equipment.

| ID | Priority | Finding | Closure evidence |
|---|---|---|---|
| A01 | Critical | DCN changes R449A to R404A, 24 to 26 tubes, condenser 13 to 20 kW, pump, panel and I/O; discipline source files remain Rev.00. | Issue coordinated Rev.01 master files and superseded index. |
| A02 | Major | Geometry mass 19.774 kg gross/cycle, 18.785 kg net/cycle, 1033.20 kg/day at 95% yield. At least 54 complete cycles in 22 h, max average cycle 24.44 min. Margin small; actual freeze/harvest/fill and yield unverified. | Thermal transient model and measured 24 h performance. |
| A03 | Critical | Product heat 7.631 kW; 20% allowance 9.157 kW. Remaining water sensible heat, metal, pump heat, ambient gains, harvest and replenishment not quantified. | Full cycle heat and water balance. |
| A04 | Critical | BITZER 4EES-4Y screening at -12/45 C: 10.682 kW cooling, 5.132 kW input. At -15/50 C: 8.390 kW cooling, 5.05 kW input; below target. OEM 2023 table assumes 20 C suction gas, 100% useful superheat and zero subcooling. | Current OEM selection using actual superheat and site envelope incl warm start and harvest; retain/reselect model based on evidence. |
| A05 | Critical | LU-VE SHVN family only; 20 kW at 10 K is a target, not selected model. Check warm-start heat rejection and air recirculation. | OEM model, fan schedule, electrical and dimensional data, approved layout. |
| A06 | Critical | Hot gas circuit lacks validated condensate path, pressure management, oil return, trapped-liquid protection and relief discharge. KVP and KVL not interchangeable. | OEM-approved P&ID, vessel ratings and sizing, hazard review. |
| A07 | Major | DML164S 023Z5067 and SGN12s 014-0183 catalog identities verified; TE5, EVR, check valves, gauges, receiver, accumulator and relief selection incomplete. | Exact part numbers and duty/PS/temperature/connection validation. |
| A08 | Major | Original envelope 1500x900x2300 and panel coordinates superseded for new condenser/panel. Existing conceptual frame cut list 28.4 m vs 42 m stock. | 3D envelope, nozzle/mount register, structural/anchor and lifting analysis, cut nesting. |
| A09 | Major | Tank 67.5 L gross, 40.5 L working, low threshold 18.9 L; working-to-low 21.6 L vs 19.774 kg gross ice before purge/hold-up. Nominal 1 min reset would require approx 20 L/min refill if all replenishment occurs then, plus flow proof. | Verify makeup flow at available pressure, tank level margins, timed water balance, potable/hygienic approval. |
| A10 | Major | Grundfos 96961023 stainless wetted construction and 0.46 kW catalog match; actual pump operating point and hygienic suitability unverified. Cutter torque, speed and gear ratio absent. | Pump curve, system head and cutter mechanical specification. |
| A11 | Critical | Load schedule still generic 4 kW and 0.55 kW fan. BITZER max input 6.9 kW and current 12.2 A; starting 53.5 A. No validated protection coordination or circuit schedule. | Approved motor load list, fault/starting study, cable sizing, PE, thermal/EMC checks. |
| A12 | Major | M221 TM221CE40T 24 DI/16 DO, TM3AI4 4 AI and ST6 HMIST6400 catalog match. Revised 19DI/10DO/4AI leaves 5DI/6DO/0 external AI spare; no Rev.01 address list. | Add spare analog capacity if required; map actual signals, terminals and cables incl pressure/feedback, audit 24VDC budget. |
| A13 | Critical | Safety relay and contactors listed but no PLr risk assessment or validated guard/emergency architecture. Missing explicit motor protection diagnostic, safety reset feedback and cause-effect definitions. | ISO 12100 risk assessment, ISO 13849-1/-2 or applicable safety engineering, validated cause-effect, independent protection and test results. |
| A14 | Major | 83 rows: 14 candidate, 55 family, 6 custom, 8 hold. Candidate not approved SKU; grouped tags and lots not physical count. Factory accessories and purchased cutter/fan packages may double count. | Itemized MPN/qty/UOM/parent assembly/vendor/datasheet/drawing/RFQ register. |
| A15 | Major | Rev.00 material Rp176675000, labour/service Rp32850000, direct Rp209525000, total Rp245144250 arithmetic passes. No updated pricing or takeoff for Rev.01. | BOM/BOQ/RAB Rev.01 and vendor quotes; cost reconciliation. |
| A16 | Major | A3 template remains; A2 1:10 GA planned but no A2 template or revised drawing issue. Drawing register has 24 entries, not 24 completed drawings. | A2 plot test, coordinated GA and discipline drawings, dimension/tag QA. |
| A17 | Major | R404A specified by owner; Indonesian HFC consumption reduction planned from 1 January 2029. No product-specific legal/import/supply verification. | Supplier documentation and applicable legal review. |
| A18 | Major | No completed FAT/SAT evidence, sanitary tests, capacity test, signed release or operating/maintenance manual. | Approved test plans, actual results, signed release and handover. |

## Sources checked
- BITZER software output dated 11 August 2023, distributor-hosted, text accessible; screenshot retrieval unavailable: https://www.hosbv.com/data/specifications/15658_Bitzer%204EES-4Y-40S%20Specifications.pdf
- https://www.se.com/id/id/product/TM221CE40T/
- https://www.se.com/id/id/product/TM3AI4/
- https://www.se.com/id/id/product/HMIST6400/
- https://www.se.com/id/id/product/ABL8RPS24100/
- https://designcenter.danfoss.com/products/p/023Z5067
- https://designcenter.danfoss.com/products/climate-solutions-for-cooling/sight-glasses/sight-glasses/sg---sgp/p/014-0183
- https://www.lenntech.com/grundfos/CMBASIS/96961023/CM3-2-A-R-I-E-AQQE.html
- https://www.kemenlh.go.id/news/detail/indonesia-bawa-kabar-baik-ke-mop38-kigali-pengurangan-bahan-perusak-ozon-capai-7266-persen

## Disposition
No design changes made by this audit. Close A01–A18 through controlled revision and recorded evidence. Concept drafting only pending closure. No claim of fabrication or procurement readiness.
