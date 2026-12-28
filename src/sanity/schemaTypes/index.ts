import { post } from "./post";
import { project } from "./project";
import { testimonial } from "./testimonial";
import { siteSettings } from "./site-settings";
import { servicePlan } from "./service-plan";

export const schemaTypes = [project, post, testimonial, servicePlan, siteSettings];

export const SETTINGS_ID = "siteSettings";
