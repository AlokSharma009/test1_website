// Spotify Web API Service
// Uses Client Credentials flow to search tracks and get 30-second previews.
//
// 🔑 HOW TO ADD YOUR API KEY:
//   1. Create a file named `.env` in the project root folder
//   2. Add these two lines (replace with your actual keys):
//        VITE_SPOTIFY_CLIENT_ID=your_client_id_here
//        VITE_SPOTIFY_CLIENT_SECRET=your_client_secret_here
//   3. Restart the dev server (npm run dev)
//
// Get your keys at: https://developer.spotify.com/dashboard

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

// In-memory token cache
let _cachedToken = null;
let _tokenExpiresAt = 0;

/**
 * Fetches a fresh access token using Client Credentials flow.
 * Automatically reuses the cached token if it hasn't expired.
 */
async function getAccessToken() {
  const now = Date.now();
  if (_cachedToken && now < _tokenExpiresAt - 60000) {
    return _cachedToken;
  }

  if (!CLIENT_ID || !CLIENT_SECRET) {
    throw new Error(
      'Spotify credentials missing. Add VITE_SPOTIFY_CLIENT_ID and VITE_SPOTIFY_CLIENT_SECRET to your .env file.'
    );
  }

  const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Spotify token error: ${err}`);
  }

  const data = await response.json();
  _cachedToken = data.access_token;
  _tokenExpiresAt = now + data.expires_in * 1000;
  return _cachedToken;
}

/**
 * Search for tracks on Spotify.
 * @param {string} query  - Search text (e.g. "Tum Hi Ho", "Ed Sheeran Perfect")
 * @param {number} limit  - Number of results to return (max 20)
 * @returns {Array}       - Array of track objects
 */
export async function searchTracks(query, limit = 12) {
  if (!query || query.trim().length < 2) return [];

  const token = await getAccessToken();
  const params = new URLSearchParams({
    q: query.trim(),
    type: 'track',
    limit: String(limit),
    market: 'IN'  // Adjust market if you want results from another country
  });

  const response = await fetch(`https://api.spotify.com/v1/search?${params}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Spotify search failed: ${err}`);
  }

  const data = await response.json();

  // Map and filter to include only tracks that have a 30-second preview URL
  return (data.tracks?.items || []).map((track) => ({
    id: track.id,
    name: track.name,
    artist: track.artists?.map((a) => a.name).join(', ') || 'Unknown Artist',
    album: track.album?.name || '',
    albumArt: track.album?.images?.[1]?.url || track.album?.images?.[0]?.url || null,
    previewUrl: track.preview_url, // 30-second MP3 preview (null if unavailable)
    spotifyUrl: track.external_urls?.spotify || null,
    durationMs: track.duration_ms || 0,
    explicit: track.explicit || false
  }));
}

/**
 * Check if Spotify credentials are configured.
 */
export function isSpotifyConfigured() {
  return Boolean(CLIENT_ID && CLIENT_SECRET);
}
