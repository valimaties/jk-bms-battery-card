// Naming of the entities of the supported integrations. The card asks for a standard key (total_voltage, cell_voltage_1 ...); the default
// integration (ESPHome, syssi/esphome-jk-bms) names it `<domain>.<entity_base>_<key>`, the others have their own names under the same entity_base.
const RS485 = {
  total_voltage: ["sensor", "tension_totale_volt"],
  current: ["sensor", "courant_total"],
  power: ["sensor", "puissance_totale"],
  state_of_charge: ["sensor", "soc_pourcentage"],
  state_of_health: ["sensor", "soh_pourcentage"],
  capacity_remaining: ["sensor", "capacite_restante_ah"],
  total_battery_capacity: ["number", "total_battery_capacity_ah"],
  charging_cycles: ["sensor", "nombre_cycle"],
  max_cell_voltage: ["sensor", "cell_voltage_max_value"],
  min_cell_voltage: ["sensor", "cell_voltage_min_value"],
  max_voltage_cell: ["sensor", "cell_voltage_max_number"],
  min_voltage_cell: ["sensor", "cell_voltage_min_number"],
  delta_cell_voltage: ["sensor", "cell_voltage_delta"],
  average_cell_voltage: ["sensor", "cell_voltage_average"],
  balancing_current: ["sensor", "balance_courant"],
  balancer_flag: ["binary_sensor", "balance_action"],
  power_tube_temperature: ["sensor", "mos_temp"],
  errors: ["sensor", "1_alarm_status"],
  hardware_version: ["sensor", "fw"],
  software_version: ["sensor", "sw"],
  total_runtime_formatted: ["sensor", "total_runtime_formatted"],
  charge_status: ["sensor", "charge_status_text"],
  balance_starting_voltage: ["number", "balance_starting_voltage"],
  balance_trigger_voltage: ["number", "balance_trigger_voltage"],
  charging: ["switch", "charging_switch"],
  discharging: ["switch", "discharging_switch"],
  balancer: ["switch", "balance_switch"],
  display_always_on: ["switch", "display_always_on_switch"],
};
const rs485 = (key) => {
  const m = String(key).match(/^(cell_voltage|cell_resistance|temperature_sensor)_(\d+)$/);
  if (m) return ["sensor", m[1] === "cell_voltage" ? `cell_${m[2]}_volt` : m[1] === "cell_resistance" ? `cell_${m[2]}_ohm` : `sonde_${m[2]}_temp`];
  return RS485[key];
};
export const INTEGRATIONS = { esphome: "ESPHome (syssi)", "jkbms-rs485": "JK-BMS RS485 (jean-luc1203)" };
export function stdId(b, key, domain = "sensor") {
  const p = b.integration === "jkbms-rs485" ? rs485(key) : null;
  return p ? `${p[0]}.${b.entity_base}_${p[1]}` : `${domain}.${b.entity_base}_${key}`;
}
