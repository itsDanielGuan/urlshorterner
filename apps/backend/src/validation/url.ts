import { z } from "zod";

export const createUrlSchema = z.object({
  longUrl: z
    .string()
    .trim()
    .url()
    .refine((val) => val.startsWith("http://") || val.startsWith("https://"), {
      message: "URL must start with http:// or https://"
    })
});

