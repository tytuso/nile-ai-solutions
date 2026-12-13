import type { MetadataRoute } from "next";

import { articles } from "@/lib/insights";
import { projects } from "@/lib/projects";

import { services } from "@/lib/services";

const baseUrl = "https://nileai.solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/ai-solutions-uganda`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ai-software-development-uganda`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ai-automation-uganda`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/responsible-ai`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...projects.map((project) => ({ url: `${baseUrl}/projects/${project.slug}`, lastModified: new Date("2026-10-11"), changeFrequency: "monthly" as const, priority: 0.8 })),
    {url: `${baseUrl}/insights`, lastModified: new Date(Math.max(...articles.map(a => Date.parse(a.date)))), changeFrequency: 'weekly', priority: 0.8},
    ...articles.map(a=>({url: `${baseUrl}/insights/${a.slug}`,lastModified:new Date(a.date),changeFrequency:'monthly' as const,priority:0.7})),
    ...servicePages,
  ];
}
