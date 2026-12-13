import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getCmsSnapshot } from "@/lib/cms";
import { SITE_URL } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const snapshot = await getCmsSnapshot();
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/accreditations",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    const enUrl = `${SITE_URL}/en${route.path}`;
    const arUrl = `${SITE_URL}/ar${route.path}`;
    const alternates = {
      languages: {
        en: enUrl,
        "en-AE": enUrl,
        ar: arUrl,
        "ar-AE": arUrl,
      },
    };

    entries.push(
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      },
      {
        url: arUrl,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      }
    );
  }

  for (const service of snapshot.services) {
    const enUrl = `${SITE_URL}/en/services/${service.slug}`;
    const arUrl = `${SITE_URL}/ar/services/${service.slug}`;
    const lastModified = service.modified ? new Date(service.modified) : now;
    const alternates = {
      languages: {
        en: enUrl,
        "en-AE": enUrl,
        ar: arUrl,
        "ar-AE": arUrl,
      },
    };

    entries.push(
      {
        url: enUrl,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates,
      },
      {
        url: arUrl,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates,
      }
    );
  }

  return entries;
}
