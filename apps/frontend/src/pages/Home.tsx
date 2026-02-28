import { useEffect, useMemo, useState } from "react";

import { createShortUrl, listShortUrls, type UrlRow } from "../api/urls";
import { ShortenForm } from "../components/ShortenForm";
import { UrlsList } from "../components/UrlsList";

export function Home() {
  const [rows, setRows] = useState<UrlRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastCreated, setLastCreated] = useState<UrlRow | null>(null);

  const sortedRows = useMemo(() => rows, [rows]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const data = await listShortUrls();
        if (!cancelled) setRows(data);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load URLs");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleShorten(longUrl: string) {
    setError(null);
    setIsLoading(true);
    try {
      const created = await createShortUrl(longUrl);
      setLastCreated(created);
      const data = await listShortUrls();
      setRows(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to shorten URL");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ marginBottom: 4 }}>URL Shortener</h1>
      <p style={{ marginTop: 0, color: "#666" }}>Shorten any URL into a 5-character local short link.</p>

      <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, padding: 16, background: "#fafafa" }}>
        <ShortenForm onShorten={handleShorten} isLoading={isLoading} />

        {error ? (
          <p style={{ marginTop: 12, color: "#b00020" }}>{error}</p>
        ) : lastCreated ? (
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <strong>Short URL:</strong>
            <a href={lastCreated.shortUrl} target="_blank" rel="noreferrer">
              {lastCreated.shortUrl}
            </a>
            <button
              type="button"
              onClick={() => void navigator.clipboard.writeText(lastCreated.shortUrl)}
              style={{
                padding: "6px 10px",
                borderRadius: 8,
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer"
              }}
            >
              Copy
            </button>
          </div>
        ) : null}
      </div>

      <UrlsList rows={sortedRows} />
    </main>
  );
}

