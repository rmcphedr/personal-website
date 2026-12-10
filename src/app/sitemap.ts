import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { publishedWork } from "@/data/work";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "services/", "work/", "partners/", "about/", "contact/", "privacy/", ...publishedWork.map((item) => "work/" + item.slug + "/")].map((path) => ({ url: site.url + "/" + path })); }
