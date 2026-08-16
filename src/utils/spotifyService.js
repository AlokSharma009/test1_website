// Music Search & Preview Service
// Primary: Spotify Web API (via Client Credentials)
// Fallback: iTunes / Apple Music Open Search API (No API key needed, high-quality 30s audio previews for millions of songs worldwide including Bollywood, Pop, Indie)

function cleanCredential(val) {
  if (!val) return '';
  return String(val).trim().replace(/^["']|["']$/g, '').trim();
}

const CLIENT_ID = cleanCredential(import.meta.env.VITE_SPOTIFY_CLIENT_ID);
const CLIENT_SECRET = cleanCredential(import.meta.env.VITE_SPOTIFY_CLIENT_SECRET);

let _cachedToken = null;
let _tokenExpiresAt = 0;

/**
 * Fetches a Spotify access token using Client Credentials.
 */
async function getSpotifyToken() {
  const now = Date.now();
  if (_cachedToken && now < _tokenExpiresAt - 60000) {
    return _cachedToken;
  }

  if (!CLIENT_ID || !CLIENT_SECRET || CLIENT_ID.includes('PASTE_YOUR') || CLIENT_SECRET.includes('PASTE_YOUR')) {
    throw new Error('Spotify credentials not set in .env');
  }

  // Spotify accepts standard Basic auth or POST body parameters
  const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);
  const bodyParams = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET
  });

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: bodyParams.toString()
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Spotify Auth Error: ${errText}`);
  }

  const data = await response.json();
  _cachedToken = data.access_token;
  _tokenExpiresAt = now + (data.expires_in || 3600) * 1000;
  return _cachedToken;
}

/**
 * Search Spotify for tracks.
 */
async function searchSpotify(query, limit = 15) {
  const token = await getSpotifyToken();
  const params = new URLSearchParams({
    q: query.trim(),
    type: 'track',
    limit: String(limit)
  });

  const response = await fetch(`https://api.spotify.com/v1/search?${params}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Spotify search error: ${errText}`);
  }

  const data = await response.json();
  return (data.tracks?.items || []).map((track) => ({
    id: `sp-${track.id}`,
    name: track.name,
    artist: track.artists?.map((a) => a.name).join(', ') || 'Unknown Artist',
    album: track.album?.name || '',
    albumArt: track.album?.images?.[1]?.url || track.album?.images?.[0]?.url || null,
    previewUrl: track.preview_url || null,
    spotifyUrl: track.external_urls?.spotify || null,
    durationMs: track.duration_ms || 0,
    explicit: track.explicit || false,
    source: 'spotify'
  }));
}

/**
 * Universal Fallback Search (iTunes API)
 * Instant results, full 30s previews for almost all global & Bollywood songs, 0 config needed.
 */
async function searchUniversal(query, limit = 15) {
  const params = new URLSearchParams({
    term: query.trim(),
    media: 'music',
    entity: 'song',
    limit: String(limit)
  });

  const response = await fetch(`https://itunes.apple.com/search?${params}`);
  if (!response.ok) {
    throw new Error('Universal search failed');
  }

  const data = await response.json();
  return (data.results || []).map((item) => ({
    id: `it-${item.trackId}`,
    name: item.trackName,
    artist: item.artistName,
    album: item.collectionName || '',
    albumArt: item.artworkUrl100?.replace('100x100bb', '300x300bb') || item.artworkUrl100,
    previewUrl: item.previewUrl, // 100% reliable 30-sec audio preview
    spotifyUrl: item.trackViewUrl,
    durationMs: item.trackTimeMillis || 0,
    explicit: item.trackExplicitness === 'explicit',
    source: 'universal'
  }));
}

/**
 * Main Track Search Function:
 * Tries Spotify first; if credentials fail or Spotify returns no preview, smoothly uses universal search so it ALWAYS works.
 */
export async function searchTracks(query, limit = 15) {
  if (!query || query.trim().length < 2) return [];

  // Try Spotify if configured
  if (isSpotifyConfigured()) {
    try {
      const spotifyResults = await searchSpotify(query, limit);
      // If Spotify found tracks with previews, return them
      const hasPreviews = spotifyResults.some((t) => t.previewUrl);
      if (hasPreviews && spotifyResults.length > 0) {
        return spotifyResults;
      }
    } catch (spotifyErr) {
      console.warn('Spotify search failed, falling back to universal search:', spotifyErr.message);
    }
  }

  // Universal high-compatibility search fallback
  return await searchUniversal(query, limit);
}

export function isSpotifyConfigured() {
  return Boolean(
    CLIENT_ID &&
    CLIENT_SECRET &&
    !CLIENT_ID.includes('PASTE_YOUR') &&
    !CLIENT_SECRET.includes('PASTE_YOUR')
  );
}
