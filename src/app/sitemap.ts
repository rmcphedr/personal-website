import type { MetadataRoute } from "next";
import { site } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "services/", "work/", "work/legal-opportunity-engine/", "work/ba-opportunity-engine/", "work/seedline/", "partners/", "about/", "contact/", "privacy/"].map((path) => ({ url: site.url + "/" + path })); }
