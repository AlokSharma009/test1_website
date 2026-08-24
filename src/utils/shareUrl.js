// URL state encoder and decoder for sharing surprise celebrations with custom background songs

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

  // Song parameters
  const songUrl = urlParams.get("surl");
  const songName = urlParams.get("sname");
  const songArtist = urlParams.get("sart");
  const songArt = urlParams.get("spic");

  let selectedSong = null;
  if (songUrl || songName) {
    selectedSong = {
      id: `shared-${Date.now()}`,
      name: songName ? decodeURIComponent(songName) : "Selected Song",
      artist: songArtist ? decodeURIComponent(songArtist) : "Custom Track",
      previewUrl: songUrl ? decodeURIComponent(songUrl) : "/music.mp3",
      albumArt: songArt ? decodeURIComponent(songArt) : null,
      source: "shared"
    };
  }

  if (p1 || p2 || months || startDate || selectedSong) {
    return {
      partner1: p1 ? decodeURIComponent(p1) : "Alex",
      partner2: p2 ? decodeURIComponent(p2) : "Sam",
      months: months ? parseFloat(months) : 6,
      startDate: startDate || "",
      theme: ["velvet", "midnight", "sunset"].includes(theme) ? theme : "velvet",
      vibe,
      customNote: customNote ? decodeURIComponent(customNote) : "",
      selectedSong,
      isSurprise
    };
  }

  return null;
}

export function generateShareUrl({ partner1, partner2, months, startDate, theme, vibe, customNote, selectedSong }) {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("p1", encodeURIComponent(partner1 || "Alex"));
  url.searchParams.set("p2", encodeURIComponent(partner2 || "Sam"));
  if (months) url.searchParams.set("m", months);
  if (startDate) url.searchParams.set("d", startDate);
  if (theme) url.searchParams.set("theme", theme);
  if (vibe) url.searchParams.set("vibe", vibe);
  if (customNote) url.searchParams.set("note", encodeURIComponent(customNote));

  // Include song information if it's a sharable URL (not a local blob URL)
  if (selectedSong && selectedSong.previewUrl && !selectedSong.previewUrl.startsWith("blob:")) {
    url.searchParams.set("surl", encodeURIComponent(selectedSong.previewUrl));
    if (selectedSong.name) url.searchParams.set("sname", encodeURIComponent(selectedSong.name));
    if (selectedSong.artist) url.searchParams.set("sart", encodeURIComponent(selectedSong.artist));
    if (selectedSong.albumArt) url.searchParams.set("spic", encodeURIComponent(selectedSong.albumArt));
  }

  url.searchParams.set("surprise", "1");
  return url.toString();
}
