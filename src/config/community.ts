function parseConfiguredHttpsUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export const HYPEBITE_DISCORD_INVITE_URL: string | null = parseConfiguredHttpsUrl(
  import.meta.env.VITE_HYPEBITE_DISCORD_URL
);

export const HYPEBITE_SOCIAL_URLS = {
  discord: HYPEBITE_DISCORD_INVITE_URL,
  x: parseConfiguredHttpsUrl(import.meta.env.VITE_HYPEBITE_X_URL),
  youtube: parseConfiguredHttpsUrl(import.meta.env.VITE_HYPEBITE_YOUTUBE_URL),
  tiktok: parseConfiguredHttpsUrl(import.meta.env.VITE_HYPEBITE_TIKTOK_URL),
  instagram: parseConfiguredHttpsUrl(import.meta.env.VITE_HYPEBITE_INSTAGRAM_URL),
  linkedin: parseConfiguredHttpsUrl(import.meta.env.VITE_HYPEBITE_LINKEDIN_URL),
} as const;
