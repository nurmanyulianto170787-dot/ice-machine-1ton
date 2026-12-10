# Sequence & Interlocks — TIM1000-AU-SO
Rev.00 | CASE STUDY — NOT FOR CONSTRUCTION

PLC capacity target 24 DI / 16 DO / 4 AI; 16 DI / 10 DO / 2 AI assigned, remaining spare. HMI 7 inch, local control only. Analog interface and range set when selecting actual sensor and PLC module.
State model for offline simulation:
- IDLE: all process requests off; manual start after readiness checks.
- FILL: makeup demand until high level, then closed; timeout alarms.
- PREFLOW: water circulation request, prove flow, then permit freezing. Include in reset/preparation time budget.
- FREEZE (20 min nominal): compressor, condenser fan, circulation pump and liquid feed requests; hot gas and cutter off. Timers and evaporator sensor are simulation indicators, not validated ice-thickness termination.
- HARVEST (3 min nominal): liquid feed and water circulation off, hot gas and cutter requests controlled by an OEM-approved harvest subroutine. Cutter allowed only with validated guarding and harvest conditions. Compressor/fan operation and pressure transition are OEM dependent; do not infer safe valve timing from state name.
- RESET (1 min total preparation budget): hot gas off; return to safe normal conditions, replenish water and restart only with readiness.
- BIN FULL: inhibit next cycle; stop according to safe process state.
- FAULT: latch alarm, remove process requests; manual reset only after cause cleared. Safety relay and hardwired protections remain independent of PLC.
Liquid-feed and harvest requests mutually exclusive. Anti-short-cycle time, pressure/temperature limits, valve transition, loss-of-flow response and restart logic require approved equipment parameters. No bypass, force or auto-reset of safety protections.

HMI screens: Overview (state, cycle counter, temperature, level, output status); Manual/service (offline simulation only until access controls validated); Alarm history (time, tag, severity, reset state); Settings (engineering access); Production (cycle yield and 24 h output). No HMI button overrides safety.
FAT offline test cases: normal 55-cycle run; low level; high level; flow lost; HP trip; oil protection; motor overload; guard open; e-stop; bin full; power failure/restart; incompatible valve commands; sensor out of range. Physical FAT/SAT only with approved risk assessment and procedures.
