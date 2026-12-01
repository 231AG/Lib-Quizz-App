import type { LocalState } from "../features/onboarding/profile";
export type PlayerChanges = Partial<Pick<LocalState, "theme" | "profile">>;
export interface PlayerStore {
  load(): Promise<LocalState>;
  save(epoch: string, changes: PlayerChanges): Promise<LocalState>;
  reset(epoch: string | null): Promise<LocalState>;
}
