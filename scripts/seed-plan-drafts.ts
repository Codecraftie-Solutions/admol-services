/**
 * Creates suggested maintenance plans as UNPUBLISHED drafts for Admoltech to review, price and
 * publish in the Studio. Uses the logged-in CLI user's token:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=upkd0ghv npx sanity exec scripts/seed-plan-drafts.ts --with-user-token
 * Only creates drafts that don't exist yet, so it never overwrites edits.
 */
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-10-01" });

const plans = [
  {
    id: "plan-inverter",
    name: "Inverter & battery care",
    service: "inverter-installation-abuja",
    frequency: "Every 3 months",
    includes: [
      "Battery health and state-of-charge check",
      "Terminal cleaning and tightening",
      "Inverter settings and error-log review",
      "Changeover and breaker test",
      "Short written report after each visit",
    ],
    idealFor: "Homes, offices, shops and clinics",
    order: 10,
  },
  {
    id: "plan-borehole",
    name: "Solar borehole care",
    service: "solar-powered-boreholes-abuja",
    frequency: "Every 6 months",
    includes: [
      "Solar panel cleaning and mounting check",
      "Pump performance and flow check",
      "Controller and wiring inspection",
      "Tank, stand and outlet check",
      "Short written report after each visit",
    ],
    idealFor: "Communities, schools, farms and estates",
    order: 20,
  },
  {
    id: "plan-street-lights",
    name: "Street-light care",
    service: "solar-street-light-installation-abuja",
    frequency: "Every 6 months",
    includes: [
      "Panel cleaning on every pole",
      "Battery and controller check",
      "Night-time lamp output check",
      "Pole, bracket and fixing inspection",
      "List of faults found, with the cost to fix",
    ],
    idealFor: "Estates, campuses and community roads",
    order: 30,
  },
  {
    id: "plan-cctv",
    name: "CCTV care",
    service: "cctv-installation-abuja",
    frequency: "Every 3 months",
    includes: [
      "Camera lens cleaning and angle check",
      "Recording and storage check",
      "Phone viewing check",
      "Cable and power inspection",
      "Short written report after each visit",
    ],
    idealFor: "Homes, offices, shops and warehouses",
    order: 40,
  },
];

async function main() {
  for (const p of plans) {
    const exists = await client.fetch<number>("count(*[_id in [$id, $draft]])", { id: p.id, draft: `drafts.${p.id}` });
    if (exists) {
      console.log(`- ${p.name}: already exists, left unchanged`);
      continue;
    }
    await client.create({
      _id: `drafts.${p.id}`,
      _type: "servicePlan",
      name: p.name,
      service: p.service,
      frequency: p.frequency,
      includes: p.includes,
      idealFor: p.idealFor,
      order: p.order,
    });
    console.log(`✓ ${p.name}: draft created`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
