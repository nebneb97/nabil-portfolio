// Counts this visit once per tab session, and only when the visitor arrived from outside the site
// (a direct link, a bookmark or another website). Returns the total, which includes them,
// or null if the count can't be reached, so the page simply leaves it out.
export async function countVisit(): Promise<number | null> {
  let fresh = false;
  try {
    const external = !document.referrer || !document.referrer.startsWith(location.origin);
    fresh = external && !sessionStorage.getItem("visit_counted");
    // Marked before the request, so a second call (React runs effects twice in development) can't count twice.
    if (fresh) sessionStorage.setItem("visit_counted", "1");
    const res = await fetch("/api/visit", { method: fresh ? "POST" : "GET" });
    if (!res.ok) throw new Error(`visit ${res.status}`);
    const { count } = await res.json();
    return typeof count === "number" && count > 0 ? count : null;
  } catch {
    if (fresh) try { sessionStorage.removeItem("visit_counted"); } catch {} // let a later visit try again
    return null;
  }
}
