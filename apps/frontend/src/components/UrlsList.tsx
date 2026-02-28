import type { UrlRow } from "../api/urls";

type Props = {
  rows: UrlRow[];
};

export function UrlsList({ rows }: Props) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2 style={{ margin: "20px 0 8px" }}>Previously shortened</h2>
      {rows.length === 0 ? (
        <p style={{ color: "#666" }}>No URLs yet.</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {rows.map((r) => (
            <div
              key={r.code}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 10,
                padding: 12,
                background: "#fff"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <a href={r.shortUrl} target="_blank" rel="noreferrer">
                  {r.shortUrl}
                </a>
                <span style={{ color: "#666", fontSize: 12 }}>{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <div style={{ marginTop: 6, color: "#333", wordBreak: "break-all" }}>{r.longUrl}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

