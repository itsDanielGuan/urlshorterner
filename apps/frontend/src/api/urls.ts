export type UrlRow = {
  code: string;
  longUrl: string;
  shortUrl: string;
  createdAt: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export async function createShortUrl(longUrl: string): Promise<UrlRow> {
  const res = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/api/urls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ longUrl })
  });

  const data = (await res.json()) as unknown;
  if (!res.ok) {
    throw new Error(typeof data === "object" && data && "error" in data ? String((data as any).error) : "Request failed");
  }
  return data as UrlRow;
}

export async function listShortUrls(): Promise<UrlRow[]> {
  const res = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/api/urls`);
  const data = (await res.json()) as unknown;
  if (!res.ok) throw new Error("Request failed");
  return data as UrlRow[];
}

