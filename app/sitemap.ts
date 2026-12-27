import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, priority: 1 }, ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.7 })), ...["expertises", "pourquoi-nous", "contact"].map((p) => ({ url: `${site.url}/${p}`, priority: 0.8 })), { url: `${site.url}/mentions-legales`, priority: 0.2 }];
}
