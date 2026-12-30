export default function sitemap() {
  const base = "https://nabiladib.vercel.app";

  const routes = [
    { url: base, priority: 1 },
  ];

  return routes.map((route) => ({
    url: route.url,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
