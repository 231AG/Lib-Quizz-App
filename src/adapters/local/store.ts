import type { PlayerStore } from "../../ports/player-store";
import {
  freshState,
  localState,
  type LocalState,
} from "../../features/onboarding/profile";

const table = "settings";
const key = "local-player";
export class DamagedData extends Error {}
function readState(value: unknown): LocalState {
  const parsed = localState.safeParse(value);
  if (!parsed.success)
    throw new DamagedData("Saved player data could not be read.");
  return parsed.data;
}
export function openStore(mode: "preview" | "public"): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("quizarena-" + mode, 2);
    let blocked = false;
    request.onblocked = () => {
      blocked = true;
      reject(new Error("Close other QuizArena tabs and retry."));
    };
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = (event) => {
      const db = request.result;
      if (event.oldVersion === 0) {
        db.createObjectStore(table).put(freshState(), key);
      } else {
        const tx = request.transaction!;
        const store = tx.objectStore(table);
        const old = store.get(key);
        old.onsuccess = () => {
          const record = old.result;
          if (record?.version !== 1) return;
          const result = localState.safeParse({
            ...record,
            version: 2,
            epoch: crypto.randomUUID(),
          });
          if (result.success) store.put(result.data, key);
          // Keep damaged legacy data intact for the confirmed recovery flow.
        };
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      if (blocked) {
        db.close();
        return;
      }
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

async function transact(
  mode: "preview" | "public",
  write: boolean,
  update: (raw: unknown) => LocalState,
) {
  const db = await openStore(mode);
  try {
    return await new Promise<LocalState>((resolve, reject) => {
      const tx = db.transaction(table, write ? "readwrite" : "readonly");
      const store = tx.objectStore(table);
      const get = store.get(key);
      let result: LocalState;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () =>
        reject(tx.error ?? new Error("Storage operation was interrupted."));
      get.onsuccess = () => {
        try {
          result = update(get.result);
          if (write) store.put(result, key);
        } catch (error) {
          tx.abort();
          reject(error);
        }
      };
    });
  } finally {
    db.close();
  }
}
export function createPlayerStore(mode: "preview" | "public"): PlayerStore {
  return {
    load: () => transact(mode, false, readState),
    save: (epoch, patch) =>
      transact(mode, true, (raw) => {
        const current = readState(raw);
        if (epoch !== current.epoch)
          throw new Error(
            "Your player data changed in another tab. Reload to continue.",
          );
        if (
          patch.profile &&
          current.profile &&
          patch.profile.id !== current.profile.id
        )
          throw new Error(
            "A player was created in another tab. Retry storage to open their profile.",
          );
        return readState({ ...current, ...patch });
      }),
    reset: (epoch) =>
      transact(mode, true, (raw) => {
        const current = localState.safeParse(raw);
        if (current.success && current.data.epoch !== epoch)
          throw new Error("Player data changed. Reload and try again.");
        return freshState();
      }),
  };
}
