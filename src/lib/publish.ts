export function isPublished(
  data: { draft?: boolean; publishAt?: string },
  now: Date = new Date()
): boolean {
  if (data.draft) return false;
  const raw = data.publishAt?.trim();
  if (!raw) return true;
  const ts = Date.parse(raw);
  if (Number.isNaN(ts)) return false;
  return ts <= now.getTime();
}
