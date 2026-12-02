import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalInfo.name} — ${personalInfo.title}`,
    short_name: personalInfo.name,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#fafafa",
    theme_color: "#09090b",
    lang: "en",
  };
}
