import { useState } from "react";

type Props = {
  onShorten: (longUrl: string) => Promise<void>;
  isLoading: boolean;
};

export function ShortenForm({ onShorten, isLoading }: Props) {
  const [longUrl, setLongUrl] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void onShorten(longUrl);
      }}
      style={{ display: "flex", gap: 12 }}
    >
      <input
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="https://example.com/very/long/url"
        inputMode="url"
        style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        disabled={isLoading || longUrl.trim().length === 0}
        style={{
          padding: "10px 14px",
          borderRadius: 8,
          border: "1px solid #222",
          background: isLoading ? "#ddd" : "#222",
          color: isLoading ? "#333" : "#fff",
          cursor: isLoading ? "not-allowed" : "pointer"
        }}
      >
        {isLoading ? "Shortening..." : "Shorten"}
      </button>
    </form>
  );
}

