import { z } from "zod";

export const interests = ["Liberian History", "General Knowledge"] as const;
export const nickname = z
  .string()
  .trim()
  .min(2)
  .max(20)
  .refine(
    (name) =>
      !Array.from(name).some(
        (char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127,
      ),
  );
export const player = z.object({
  id: z.uuid(),
  createdAt: z.iso.datetime(),
  nickname,
  avatar: z.number().int().min(1).max(6),
  interests: z.array(z.enum(interests)).max(2),
});
export const themePreference = z.enum(["dark", "light", "system"]);
export const localState = z.object({
  version: z.literal(2),
  epoch: z.uuid(),
  profile: player.nullable(),
  theme: themePreference,
});
export type Player = z.infer<typeof player>;
export type LocalState = z.infer<typeof localState>;
export type Theme = LocalState["theme"];
export function freshState(): LocalState {
  return {
    version: 2,
    epoch: crypto.randomUUID(),
    profile: null,
    theme: "dark",
  };
}
