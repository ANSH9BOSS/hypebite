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
