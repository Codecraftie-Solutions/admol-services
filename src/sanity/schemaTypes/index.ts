import { post } from "./post";
import { project } from "./project";
import { testimonial } from "./testimonial";
import { siteSettings } from "./site-settings";

export const schemaTypes = [project, post, testimonial, siteSettings];

export const SETTINGS_ID = "siteSettings";
