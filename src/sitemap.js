import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { SitemapStream, streamToPromise } from "sitemap";

export const sitemapRoutes = [
  { url: "/", changefreq: "monthly", priority: 1.0 },
  { url: "/project1", changefreq: "monthly", priority: 0.7 },
  { url: "/project2", changefreq: "monthly", priority: 0.7 },
  { url: "/project3", changefreq: "monthly", priority: 0.7 },
];

export async function generateSitemap(siteUrl, outputPath = "public/sitemap.xml") {
  let baseUrl;

  try {
    const parsedUrl = new URL(siteUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("SITE_URL must use http or https.");
    }
    baseUrl = parsedUrl.toString().replace(/\/+$/, "");
  } catch (error) {
    throw new Error(
      `Invalid SITE_URL "${siteUrl}". Set SITE_URL to your site's full URL, for example https://example.com.`,
      { cause: error },
    );
  }

  const sitemap = new SitemapStream({ hostname: baseUrl });
  sitemapRoutes.forEach((route) => sitemap.write(route));
  sitemap.end();
  const sitemapXml = await streamToPromise(sitemap);

  await writeFile(resolve(outputPath), sitemapXml);
  return resolve(outputPath);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) {
    throw new Error("SITE_URL is required. Set it to your website's full URL before generating the sitemap.");
  }

  const outputPath = await generateSitemap(siteUrl);
  console.log(`Sitemap generated at ${outputPath}`);
}