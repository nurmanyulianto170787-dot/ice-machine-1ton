# Design Basis — TIM1000-DB-001
Rev.00 | CASE STUDY — NOT FOR CONSTRUCTION

| Parameter | Design value |
|---|---:|
| Nominal capacity | 1000 kg/24 h |
| Product | Tube ice OD 32 mm / bore 12 mm |
| Active tube count | 24 |
| Active freezing length | 1200 mm |
| Ice density | 917 kg/m³ |
| Inlet water | 30 °C |
| Ice discharge temperature | -2 °C |
| Ambient design | 35 °C |
| Freeze / harvest / drain-reset | 20 / 3 / 1 min |
| Effective production | 22 h/day |
| Refrigerant | R449A |
| Evaporation selection point | -12 °C dew |
| Condensation selection point | 45 °C dew; property calculation also uses bubble point |
| Power supply | 400 V 3Ph 50 Hz + N + PE |
| Control | 24 VDC |

## Capacity balance
m = 24 × π/4 × (0.032² − 0.012²) × 1.2 × 917 = 18.25 kg/cycle (rounded).
55 cycles × 18.25 = 1003.75 kg/day. Allowance for operational interruption = 2 h/day. Net output depends on harvest yield; no performance guarantee.
Heat removal = 18.25 × (4.18 × 30 + 333.5 + 2.1 × 2) / 1200 = 7.04 kW during freeze. Design margin 20% gives 8.45 kW. Select compressor using OEM performance at design evaporating/condensing points, suction superheat and liquid subcooling. Compressor motor class 4 kW from BOM R01; motor rating is not a verified absorbed input. Condenser duty 13 kW (BOM R02); verify heat rejection at design ambient and compressor absorbed power. No compressor map supplied.
Theoretical water retained in ice 1.0 m³/day, excluding purge and cleaning. Water circulation 2 m³/h internal loop (not consumption). Potable supply and food-contact components; validate sanitation.
R449A is a blend; use dew temperature for superheat and bubble temperature for subcooling. OEM property reference: https://www.opteon.com/en/Products/Refrigerants/xp40
Pressure rating, relief sizing, refrigerant inventory and actual HP/LP settings are release hold points, not design setpoints for use in the field.
