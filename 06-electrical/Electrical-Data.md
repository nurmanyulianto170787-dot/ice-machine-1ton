# Electrical Data — TIM1000-ED-001
Rev.00 | CASE STUDY — NOT FOR CONSTRUCTION
400 V 3Ph 50 Hz + N + PE, control 24 VDC. Panel PN-101 envelope 500×600×250 mm (W×H×D).
| Motor | Tag | kW | Starter | BOM |
|---|---|---:|---|---|
| Compressor | M-101 | 4.00 | KM-101 / OL-101 | R01 |
| Condenser fan | M-102 | 0.55 | KM-102 / OL-102 | R02 |
| Circulation pump | M-103 | 0.37 | KM-103 / OL-103 | W01 |
| Cutter | M-104 | 0.37 | KM-104 / OL-104 | M02 |
Connected motor rating 5.29 kW plus auxiliary allowance 0.30 kW. Design drawing supply class 16 A for load study only; not a breaker selection. Actual current from motor nameplates and compressor application data. Starting current, fault level, protective coordination, earthing, conductor derating, and voltage drop must be verified.
Single line: inlet X0 → lockable Q0 → distribution → QF101–104 branch protection → KM101–104 → OL101–104 → motors. Protected auxiliary branch → PS-101 24 VDC → PLC, HMI, interface relays, sensors, valves. Separate safety relay SR-101 monitors emergency stop and guard and removes hazardous motion/energy via validated safety architecture; independent compressor HP/oil protections act outside PLC. No automatic restart after emergency or power return.
Terminal groups: X0 supply L1/L2/L3/N/PE; X1 compressor U/V/W/PE; X2 fan U/V/W/PE; X3 pump U/V/W/PE; X4 cutter U/V/W/PE; X5 field sensors 24V/0V/signals; X6 valve outputs; X7 safety channels; X8 analog inputs; X9 Ethernet interface. PLC addresses in I/O register are logical addresses not vendor terminals.
Cable schedule for drafting: C01 inlet 5-core; C02–C05 motors 4-core incl PE; C06–C09 dry-contact/status sensors 3-core; C10–C12 valves 2-core plus PE when required; C13–C14 shielded analog pair; C15 safety multi-core per selected devices; C16 Ethernet industrial. Route power/control separately. Conductor size and safety channels subject to approval; no energization using this schedule. Panel segregate power left, control right, terminals bottom; verify heat rise and device clearances.
