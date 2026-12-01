"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Art,
  Avatar,
  Notice,
  ThemeSelect,
  Steps,
  ResetDialog,
  ModeInfo,
} from "./FoundationUI";
import { Dashboard } from "./Dashboard";
import { Brand, Icon } from "./Icon";
import {
  freshState,
  interests,
  nickname,
  type LocalState,
} from "../features/onboarding/profile";
import { DamagedData, createPlayerStore } from "../adapters/local/store";
import { contentMode } from "../domain/content/repository";

const mode = contentMode;
const playerStore = createPlayerStore(mode);
const tabs = [
  ["home", "Home", "home"],
  ["play", "Play", "play"],
  ["records", "Leaderboard", "trophy"],
  ["profile", "Profile", "user"],
] as const;
const avatarNames = ["Amara", "Emmanuel", "Grace", "James", "Faith", "Daniel"];
type Step = "welcome" | "player" | "interests" | "tutorial";
function openPage(route: string) {
  location.hash = route;
}
export function Arena() {
  const [state, setState] = useState<LocalState | null>(null);
  const [error, setError] = useState("");
  const [corrupt, setCorrupt] = useState(false);
  const [temporary, setTemporary] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(1);
  const [picked, setPicked] = useState<string[]>([...interests]);
  const [invalid, setInvalid] = useState(false);
  const [route, setRoute] = useState("home");
  const [category, setCategory] = useState<string>(interests[0]);
  const [replay, setReplay] = useState(false);
  const heading = useRef<HTMLElement>(null);
  const nickInput = useRef<HTMLInputElement>(null);
  const channel = useRef<BroadcastChannel | null>(null);
  const locking = useRef(false);
  const loadedEpoch = useRef<string | null>(null);
  const loadedProfile = useRef<string | null>(null);

  const report = useCallback((e: unknown) => {
    setError(
      e instanceof Error ? e.message : "Browser storage is unavailable.",
    );
    setCorrupt(e instanceof DamagedData);
  }, []);
  const refresh = useCallback(async () => {
    try {
      const next = await playerStore.load();
      if (loadedEpoch.current && loadedEpoch.current !== next.epoch) {
        clearForm();
        openPage("home");
      }
      loadedEpoch.current = next.epoch;
      if (next.profile?.id !== loadedProfile.current) {
        setCategory(next.profile?.interests[0] ?? interests[0]);
        loadedProfile.current = next.profile?.id ?? null;
      }
      setState(next);
      setError("");
      setCorrupt(false);
    } catch (e) {
      report(e);
    }
  }, [report]);
  useEffect(() => {
    if (temporary) return;
    const sync = () => {
      if (!document.hidden && !locking.current) void refresh();
    };
    sync();
    const bc =
      typeof BroadcastChannel === "function"
        ? new BroadcastChannel("quizarena-" + mode)
        : null;
    channel.current = bc;
    if (bc) bc.onmessage = sync;
    document.addEventListener("visibilitychange", sync);
    return () => {
      bc?.close();
      channel.current = null;
      document.removeEventListener("visibilitychange", sync);
    };
  }, [refresh, temporary]);
  useEffect(() => {
    const sync = () => {
      const key = location.hash.slice(1);
      setRoute(
        [...tabs.map((t) => String(t[0])), "settings"].includes(key)
          ? key
          : "home",
      );
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [route, step, replay, state?.profile?.id]);
  useEffect(() => {
    document.documentElement.dataset.theme = state?.theme ?? "dark";
  }, [state?.theme]);

  async function persist(
    patch: Partial<Pick<LocalState, "profile" | "theme">>,
  ) {
    if (!state || locking.current) return false;
    locking.current = true;
    setBusy(true);
    try {
      const next = temporary
        ? { ...state, ...patch }
        : await playerStore.save(state.epoch, patch);
      loadedEpoch.current = next.epoch;
      loadedProfile.current = next.profile?.id ?? null;
      setState(next);
      setError("");
      if (!temporary) channel.current?.postMessage("changed");
      return true;
    } catch (e) {
      report(e);
      return false;
    } finally {
      locking.current = false;
      setBusy(false);
    }
  }
  function clearForm() {
    setStep("welcome");
    setName("");
    setPicked([...interests]);
    setAvatar(1);
    setInvalid(false);
    setReplay(false);
  }
  async function reset() {
    setConfirm(false);
    if (locking.current) return;
    locking.current = true;
    setBusy(true);
    try {
      const next = temporary
        ? freshState()
        : await playerStore.reset(state?.epoch ?? null);
      loadedEpoch.current = next.epoch;
      loadedProfile.current = null;
      setState(next);
      setError("");
      setCorrupt(false);
      clearForm();
      openPage("home");
      if (!temporary) channel.current?.postMessage("changed");
    } catch (e) {
      report(e);
    } finally {
      locking.current = false;
      setBusy(false);
    }
  }
  async function finish(suggestions: string[]) {
    if (replay) {
      setReplay(false);
      return;
    }
    const parsed = nickname.safeParse(name);
    if (!parsed.success) {
      setInvalid(true);
      setStep("player");
      return;
    }
    const ok = await persist({
      profile: {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        nickname: parsed.data,
        avatar,
        interests: interests.filter((i) => suggestions.includes(i)),
      },
    });
    if (ok) {
      setCategory(suggestions[0] ?? interests[0]);
      openPage("home");
    }
  }
  const profile = state?.profile;
  const onboarding = !profile || replay;
  const actualStep = replay ? "tutorial" : step;
  const theme = state && (
    <ThemeSelect
      value={state.theme}
      disabled={busy}
      change={(v) => void persist({ theme: v })}
    />
  );
  const tutorial = (
    <>
      <h1>How to play</h1>
      <p className="lead">Choose your category, then play your way.</p>
      <ol className="lessons">
        {(
          [
            [
              "flag",
              "Pick a category",
              "Explore Liberian History or General Knowledge.",
            ],
            [
              "book",
              "Practice at your pace",
              "Choose a length and difficulty. Add a timer if you like.",
            ],
            [
              "bolt",
              "Challenge the bot",
              "Play seven 15-second rounds. Correct answers come first, then points break ties.",
            ],
          ] as const
        ).map(([icon, title, body]) => (
          <li key={title}>
            <span className="icon-box">
              <Icon name={icon} />
            </span>
            <div>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <button
        className="primary"
        disabled={busy}
        onClick={() => void finish(picked)}
      >
        {replay ? "Back to settings" : "Enter the arena"}
      </button>
      {!replay && (
        <button
          className="quiet"
          disabled={busy}
          onClick={() => void finish(picked)}
        >
          Skip tutorial
        </button>
      )}
    </>
  );
  return (
    <div className={"app " + (onboarding ? "intro-app" : "signed-app")}>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          heading.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="topbar">
        <Brand />
        <div className="header-tools">
          {theme}
          {profile && <Avatar value={profile.avatar} size={34} />}
        </div>
      </header>
      <div className="workspace">
        {profile && !replay && (
          <nav className="nav" aria-label="Main navigation">
            {[...tabs, ["settings", "Settings", "settings"] as const].map(
              ([key, title, icon]) => (
                <a
                  key={key}
                  className={"nav-" + key}
                  href={"#" + key}
                  aria-current={route === key ? "page" : undefined}
                >
                  <Icon name={icon} />
                  <span>{title}</span>
                </a>
              ),
            )}
          </nav>
        )}
        <main id="main-content" tabIndex={-1} ref={heading}>
          {error && (
            <div role="alert" className="alert">
              <strong>Local storage needs attention</strong>
              <p>{error}</p>
              <div className="actions">
                <button onClick={() => void refresh()}>Retry storage</button>
                {corrupt && (
                  <button onClick={() => setConfirm(true)}>
                    Reset saved data
                  </button>
                )}
                <button
                  onClick={() => {
                    setTemporary(true);
                    setState(state ?? freshState());
                    setError("");
                  }}
                >
                  Use temporary mode
                </button>
              </div>
            </div>
          )}
          {temporary && (
            <div className="alert">
              Temporary mode · Changes last until you leave or reload.
            </div>
          )}
          {!state ? (
            !error && <p role="status">Opening your arena…</p>
          ) : onboarding ? (
            <div
              className={
                "intro " + (actualStep === "welcome" ? "welcome" : "form-page")
              }
            >
              {actualStep === "welcome" ? (
                <>
                  <div className="intro-copy">
                    <span className="category-line">
                      <Icon name="flag" size={16} /> Liberia &amp; beyond
                    </span>
                    <h1>
                      Challenge your <em>knowledge.</em>
                    </h1>
                    <p className="lead">
                      Explore Liberian history and general knowledge. Practice
                      on your own or take on an adaptive bot.
                    </p>
                    <div className="mode-pair">
                      <ModeInfo />
                      <ModeInfo bot />
                    </div>
                    <button
                      className="primary start"
                      onClick={() => setStep("player")}
                    >
                      Get started
                    </button>
                    <p className="local-note">
                      <Icon name="shield" size={15} /> Local play · No account
                      needed
                    </p>
                  </div>
                  <Art />
                </>
              ) : (
                <>
                  <section className="form-copy">
                    {!replay && (
                      <>
                        <Steps
                          step={
                            actualStep === "player"
                              ? 1
                              : actualStep === "interests"
                                ? 2
                                : 3
                          }
                        />
                        <button
                          className="back"
                          onClick={() =>
                            setStep(
                              actualStep === "player"
                                ? "welcome"
                                : actualStep === "interests"
                                  ? "player"
                                  : "interests",
                            )
                          }
                        >
                          <Icon name="back" size={14} /> Back
                        </button>
                      </>
                    )}
                    {actualStep === "player" && (
                      <form
                        noValidate
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!nickname.safeParse(name).success) {
                            setInvalid(true);
                            nickInput.current?.focus();
                            return;
                          }
                          setName(name.trim());
                          setInvalid(false);
                          setStep("interests");
                        }}
                      >
                        <h1>Create your player</h1>
                        <p className="lead">
                          Pick an avatar and a nickname for the arena.
                        </p>
                        <fieldset>
                          <legend>Player avatar</legend>
                          <div className="avatars">
                            {avatarNames.map((label, i) => (
                              <label key={label}>
                                <input
                                  type="radio"
                                  name="avatar"
                                  aria-label={label + " avatar"}
                                  checked={avatar === i + 1}
                                  onChange={() => setAvatar(i + 1)}
                                />
                                <Avatar value={i + 1} />
                              </label>
                            ))}
                          </div>
                        </fieldset>
                        <label className="field" htmlFor="nickname">
                          Nickname
                        </label>
                        <input
                          id="nickname"
                          ref={nickInput}
                          autoComplete="nickname"
                          placeholder="Your nickname"
                          value={name}
                          aria-invalid={invalid}
                          aria-describedby="name-help"
                          onChange={(e) => {
                            setName(e.target.value);
                            setInvalid(false);
                          }}
                        />
                        <small
                          id="name-help"
                          className={invalid ? "invalid" : ""}
                        >
                          {invalid
                            ? "Enter 2–20 characters without control characters."
                            : "2–20 characters"}
                        </small>
                        <button className="primary" type="submit">
                          Continue
                        </button>
                        <p className="local-note">
                          <Icon name="shield" size={16} />{" "}
                          {temporary
                            ? "Your player lasts for this visit only."
                            : "Your progress is saved in this browser."}
                        </p>
                      </form>
                    )}
                    {actualStep === "interests" && (
                      <>
                        <h1>Pick your categories</h1>
                        <p className="lead">
                          Choose your interests for suggestions. Both categories
                          are always available.
                        </p>
                        <div className="choices">
                          {interests.map((v, i) => (
                            <label
                              key={v}
                              className={
                                "choice " +
                                (picked.includes(v) ? "selected" : "")
                              }
                            >
                              <span className="icon-box">
                                <Icon name={i ? "globe" : "flag"} />
                              </span>
                              <strong>{v}</strong>
                              <input
                                type="checkbox"
                                checked={picked.includes(v)}
                                onChange={() =>
                                  setPicked((p) =>
                                    p.includes(v)
                                      ? p.filter((x) => x !== v)
                                      : [...p, v],
                                  )
                                }
                              />
                            </label>
                          ))}
                        </div>
                        <button
                          className="primary"
                          onClick={() => setStep("tutorial")}
                        >
                          Continue
                        </button>
                        <button
                          className="quiet"
                          onClick={() => {
                            setPicked([...interests]);
                            setStep("tutorial");
                          }}
                        >
                          Skip interests
                        </button>
                      </>
                    )}
                    {actualStep === "tutorial" && tutorial}
                  </section>
                  <Art compact />
                </>
              )}
            </div>
          ) : (
            <Dashboard
              route={route}
              profile={profile}
              temporary={temporary}
              category={category}
              setCategory={setCategory}
              replay={() => setReplay(true)}
              confirmReset={() => setConfirm(true)}
            />
          )}
        </main>
      </div>
      <Notice />
      {confirm && (
        <ResetDialog
          close={() => setConfirm(false)}
          confirm={() => void reset()}
        />
      )}
    </div>
  );
}
