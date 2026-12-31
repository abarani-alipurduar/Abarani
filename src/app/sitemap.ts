import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.abarani.in";

  return [
    {
      url: `${baseUrl}/`,
    },
    {
      url: `${baseUrl}/schools`,
    },
    {
      url: `${baseUrl}/daily-ethnic`,
    },
    {
      url: `${baseUrl}/contact`,
    },
  ];
}
