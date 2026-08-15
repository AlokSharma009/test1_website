// URL state encoder and decoder for sharing surprise celebrations

export function getShareParams() {
  if (typeof window === "undefined") return null;

  const urlParams = new URLSearchParams(window.location.search);
  const p1 = urlParams.get("p1");
  const p2 = urlParams.get("p2");
  const months = urlParams.get("m");
  const startDate = urlParams.get("d");
  const theme = urlParams.get("theme") || "velvet";
  const vibe = urlParams.get("vibe") || "romantic";
  const customNote = urlParams.get("note") || "";
  const isSurprise = urlParams.get("surprise") === "1" || Boolean(p1 && p2);

  if (p1 || p2 || months || startDate) {
    return {
      partner1: p1 ? decodeURIComponent(p1) : "Me",
      partner2: p2 ? decodeURIComponent(p2) : "My Love",
      months: months ? parseFloat(months) : 6,
      startDate: startDate || "",
      theme: ["velvet", "midnight", "sunset"].includes(theme) ? theme : "velvet",
      vibe,
      customNote: customNote ? decodeURIComponent(customNote) : "",
      isSurprise
    };
  }

  return null;
}

export function generateShareUrl({ partner1, partner2, months, startDate, theme, vibe, customNote }) {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("p1", encodeURIComponent(partner1 || "Me"));
  url.searchParams.set("p2", encodeURIComponent(partner2 || "My Love"));
  if (months) url.searchParams.set("m", months);
  if (startDate) url.searchParams.set("d", startDate);
  if (theme) url.searchParams.set("theme", theme);
  if (vibe) url.searchParams.set("vibe", vibe);
  if (customNote) url.searchParams.set("note", encodeURIComponent(customNote));
  url.searchParams.set("surprise", "1");
  return url.toString();
}
