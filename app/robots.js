import { site } from "@/lib/site";

export default function robots() {
  return {
    rules: [
      { userAgent: "Mediapartners-Google", allow: "/" },
      {
        userAgent: "*",
        allow: "/",
        // App screens are tools, not content
        disallow: [
          "/dashboard",
          "/study",
          "/add-word",
          "/words",
          "/edit-word/",
          "/progress",
          "/settings",
        ],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
