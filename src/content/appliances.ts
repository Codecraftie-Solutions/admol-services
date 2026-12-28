/**
 * Typical running power for common appliances in Nigerian homes and small offices.
 * `duty` is the share of time the appliance actually draws power while switched on
 * (fridges and freezers cycle). `motor` marks appliances with a start-up surge.
 * These are planning estimates; the site visit confirms real loads.
 */
export type Appliance = {
  id: string;
  name: string;
  watts: number;
  duty: number;
  motor?: boolean;
  /** Shown as a caution: heavy loads that make backup systems expensive. */
  heavy?: boolean;
  group: "Lighting & comfort" | "Entertainment & work" | "Kitchen" | "Heavy loads";
};

export const appliances: Appliance[] = [
  { id: "led", name: "LED bulb", watts: 10, duty: 1, group: "Lighting & comfort" },
  { id: "ceiling-fan", name: "Ceiling fan", watts: 75, duty: 1, group: "Lighting & comfort" },
  { id: "standing-fan", name: "Standing / rechargeable fan", watts: 55, duty: 1, group: "Lighting & comfort" },
  { id: "router", name: "Wi-Fi router", watts: 15, duty: 1, group: "Entertainment & work" },
  { id: "phone", name: "Phone charging", watts: 10, duty: 1, group: "Entertainment & work" },
  { id: "laptop", name: "Laptop", watts: 65, duty: 1, group: "Entertainment & work" },
  { id: "desktop", name: "Desktop computer + monitor", watts: 200, duty: 1, group: "Entertainment & work" },
  { id: "tv-small", name: "TV up to 43\"", watts: 70, duty: 1, group: "Entertainment & work" },
  { id: "tv-large", name: "TV 50\" or larger", watts: 130, duty: 1, group: "Entertainment & work" },
  { id: "decoder", name: "Decoder / sound system", watts: 25, duty: 1, group: "Entertainment & work" },
  { id: "printer", name: "Printer (idle/standby average)", watts: 30, duty: 1, group: "Entertainment & work" },
  { id: "cctv", name: "CCTV recorder + 4 cameras", watts: 50, duty: 1, group: "Entertainment & work" },
  { id: "fridge", name: "Fridge", watts: 150, duty: 0.5, motor: true, group: "Kitchen" },
  { id: "freezer", name: "Deep freezer", watts: 200, duty: 0.5, motor: true, group: "Kitchen" },
  { id: "blender", name: "Blender (occasional)", watts: 400, duty: 0.05, motor: true, group: "Kitchen" },
  { id: "microwave", name: "Microwave (occasional)", watts: 1200, duty: 0.05, heavy: true, group: "Kitchen" },
  { id: "pump", name: "Water pump (1 hp)", watts: 750, duty: 0.15, motor: true, heavy: true, group: "Heavy loads" },
  { id: "ac", name: "Air conditioner (1 hp, inverter type)", watts: 900, duty: 0.7, motor: true, heavy: true, group: "Heavy loads" },
  { id: "iron", name: "Pressing iron", watts: 1000, duty: 0.1, heavy: true, group: "Heavy loads" },
];

const INVERTER_SIZES_KVA = [1, 1.5, 2.5, 3.5, 5, 7.5, 10, 15, 20];
const BATTERY_SIZES_KWH = [2.5, 5, 7.5, 10, 15, 20, 25, 30];
const PANEL_WATTS = 550;
/** Conservative average daily peak-sun hours across most of Nigeria. */
const PEAK_SUN_HOURS = 4.5;

export type Sizing = {
  runningWatts: number;
  peakWatts: number;
  dailyWh: number;
  inverterKva: number;
  batteryKwh: number;
  panels: number;
  panelKw: number;
  hasHeavy: boolean;
  tooLarge: boolean;
};

function roundUpTo(sizes: number[], value: number) {
  return sizes.find((s) => s >= value) ?? sizes[sizes.length - 1];
}

/** Estimate an inverter, lithium battery bank and solar array for the selected loads. */
export function sizeSystem(qty: Record<string, number>, backupHours: number): Sizing {
  const chosen = appliances.filter((a) => (qty[a.id] ?? 0) > 0);
  const runningWatts = chosen.reduce((sum, a) => sum + a.watts * qty[a.id], 0);
  // The largest motor can draw roughly 3x its rating for a moment when it starts.
  const largestMotor = Math.max(0, ...chosen.filter((a) => a.motor).map((a) => a.watts));
  const peakWatts = runningWatts + largestMotor * 2;
  const dailyWh = chosen.reduce((sum, a) => sum + a.watts * qty[a.id] * a.duty * backupHours, 0);

  // Lithium: ~90% usable, ~90% round-trip efficiency.
  const batteryNeeded = dailyWh / 0.9 / 0.9 / 1000;
  const batteryKwh = dailyWh ? roundUpTo(BATTERY_SIZES_KWH, batteryNeeded) : 0;

  // Panels to refill the battery's daily use, allowing ~20% losses.
  const panelKwNeeded = dailyWh / 1000 / PEAK_SUN_HOURS / 0.8;
  const panels = dailyWh ? Math.max(2, Math.ceil((panelKwNeeded * 1000) / PANEL_WATTS)) : 0;
  const panelKw = (panels * PANEL_WATTS) / 1000;

  // Inverter: 0.8 power factor with 25% headroom on the running load, enough surge for the
  // largest motor, and a hybrid charger big enough to take the panels (~1.3x PV per kVA).
  const neededKva = Math.max((runningWatts * 1.25) / 800, peakWatts / 1000 / 0.8 / 1.5, panelKw / 1.3);
  const inverterKva = runningWatts ? roundUpTo(INVERTER_SIZES_KVA, neededKva) : 0;

  return {
    runningWatts,
    peakWatts,
    dailyWh,
    inverterKva,
    batteryKwh,
    panels,
    panelKw,
    hasHeavy: chosen.some((a) => a.heavy),
    tooLarge: neededKva > INVERTER_SIZES_KVA[INVERTER_SIZES_KVA.length - 1] || batteryNeeded > 30,
  };
}

export { PANEL_WATTS };
