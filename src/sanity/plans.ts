import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { client } from "./client";

export type ServicePlan = {
  _id: string;
  name: string;
  service: string;
  frequency: string;
  includes: string[];
  idealFor?: string;
  price?: string;
};

const query = defineQuery(`
  *[_type == "servicePlan"] | order(order asc, name asc){ _id, name, service, frequency, includes, idealFor, price }
`);

/** Published maintenance plans. Drafts in the Studio are not returned. */
export async function getPlans(): Promise<ServicePlan[]> {
  "use cache";
  cacheTag("plan");
  cacheLife("hours");
  if (!client) return [];
  try {
    return await client.fetch<ServicePlan[]>(query);
  } catch (err) {
    console.error("[plans] Sanity fetch failed", err);
    cacheLife("minutes");
    return [];
  }
}
