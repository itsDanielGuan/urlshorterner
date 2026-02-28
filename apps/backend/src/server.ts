import cors from "cors";
import express from "express";

import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import { prisma } from "./db/client";
import { generateCode } from "./services/shortCode";
import { createUrlSchema } from "./validation/url";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/urls", async (req, res) => {
  const parsed = createUrlSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.flatten()
    });
  }

  const { longUrl } = parsed.data;
  const baseUrl = process.env.PUBLIC_BASE_URL ?? `http://localhost:${process.env.PORT ?? 3000}`;

  for (let attempt = 0; attempt < 10; attempt++) {
    const code = generateCode(5);
    try {
      const created = await prisma.shortUrl.create({
        data: { code, longUrl },
        select: { code: true, longUrl: true, createdAt: true }
      });

      return res.status(201).json({
        ...created,
        shortUrl: `${baseUrl.replace(/\/$/, "")}/${created.code}`
      });
    } catch (err: unknown) {
      if (err instanceof PrismaClientKnownRequestError && err.code === "P2002") {
        continue;
      }
      // eslint-disable-next-line no-console
      console.error(err);
      return res.status(500).json({ error: "Internal server error" });
    }
  }

  return res.status(500).json({ error: "Failed to allocate short code" });
});

app.get("/api/urls", async (_req, res) => {
  const baseUrl = process.env.PUBLIC_BASE_URL ?? `http://localhost:${process.env.PORT ?? 3000}`;
  const rows = await prisma.shortUrl.findMany({
    orderBy: { createdAt: "desc" },
    select: { code: true, longUrl: true, createdAt: true }
  });

  res.json(
    rows.map((r: { code: string; longUrl: string; createdAt: Date }) => ({
      ...r,
      shortUrl: `${baseUrl.replace(/\/$/, "")}/${r.code}`
    }))
  );
});

app.get("/health", (req, res) => {
  res.json({ okay: true });
});

app.get("/:code", async (req, res) => {
  const code = String(req.params.code ?? "");
  if (!/^[0-9A-Za-z]{5}$/.test(code)) {
    return res.status(404).send("Not found");
  }

  const row = await prisma.shortUrl.findUnique({
    where: { code },
    select: { longUrl: true }
  });

  if (!row) return res.status(404).send("Not found");
  return res.redirect(302, row.longUrl);
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`backend listening on http://localhost:${port}`);
});

