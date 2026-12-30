export default function sitemap() {
  const base = "https://nabiladib.vercel.app";

  const routes = [
    { url: base, priority: 1 },
    { url: `${base}/privacy`, priority: 0.3 },
    { url: `${base}/terms`, priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: route.url,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
