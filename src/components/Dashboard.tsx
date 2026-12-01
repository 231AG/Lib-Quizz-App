import { Art, Avatar, ModeInfo } from "./FoundationUI";
import { Icon } from "./Icon";
import { interests, type Player } from "../features/onboarding/profile";
import { getCategoryQuestions } from "../domain/content/repository";
type Props = {
  route: string;
  profile: Player;
  temporary: boolean;
  category: string;
  setCategory: (value: string) => void;
  replay: () => void;
  confirmReset: () => void;
};
export function Dashboard({
  route,
  profile,
  temporary,
  category,
  setCategory,
  replay,
  confirmReset,
}: Props) {
  return (
    <section className="dashboard">
      {route === "home" && (
        <>
          <div className="home-hero">
            <div>
              <h1>
                Welcome, <em>{profile.nickname}.</em>
              </h1>
              <p>Explore your categories and play modes.</p>
              <a className="primary" href="#play">
                Explore play modes
              </a>
            </div>
            <Art compact />
          </div>
          <div className="stats">
            {[
              ["Level", "1"],
              ["Lifetime XP", "0"],
              ["Daily streak", "0 days"],
            ].map(([l, n]) => (
              <div key={l}>
                <small>{l}</small>
                <strong>{n}</strong>
              </div>
            ))}
          </div>
          <h2>Your categories</h2>
          <div className="category-grid">
            {interests.map((v, i) => (
              <button
                className="category-card"
                key={v}
                onClick={() => {
                  setCategory(v);
                  location.hash = "play";
                }}
              >
                <Icon name={i ? "globe" : "flag"} size={28} />
                <strong>{v}</strong>
                <small>{getCategoryQuestions(v).length} questions</small>
              </button>
            ))}
          </div>
          <p className="muted">
            Your first completed session will appear here.
          </p>
        </>
      )}
      {route === "play" && (
        <>
          <h1>Play</h1>
          <p className="lead">
            Explore the categories and upcoming play modes.
          </p>
          <label className="field" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {interests.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <p className="muted">
            {getCategoryQuestions(category).length} questions in this edition
          </p>
          <div className="panel">
            <ModeInfo />
            <p>Practice becomes available in Phase 2.</p>
          </div>
          <div className="panel">
            <ModeInfo bot />
            <p>Bot battles become available in Phase 3.</p>
          </div>
        </>
      )}
      {route === "records" && (
        <>
          <h1>Leaderboard</h1>
          <div className="panel">
            <Icon name="trophy" />
            <h2>Personal records</h2>
            <p>You have no completed sessions yet.</p>
            <a href="#play">Explore play modes</a>
          </div>
        </>
      )}
      {route === "profile" && (
        <>
          <h1>Player profile</h1>
          <div className="panel">
            <Avatar value={profile.avatar} size={72} />
            <h2>{profile.nickname}</h2>
            <p>{profile.interests.join(" · ") || "No interests selected"}</p>
            <small>
              {temporary
                ? "Temporary player for this visit."
                : "Saved on this browser."}
            </small>
          </div>
          <a href="#settings">Open settings</a>
        </>
      )}
      {route === "settings" && (
        <>
          <h1>Settings</h1>
          <div className="panel">
            <h2>Appearance</h2>
            <p>Choose Dark, Light or System from the theme menu above.</p>
          </div>
          <div className="panel">
            <h2>Player setup</h2>
            <p>
              {temporary
                ? "You are using temporary storage."
                : "Your profile and preferences are saved on this browser."}
            </p>
            <div className="actions">
              <button onClick={() => replay()}>Replay tutorial</button>
              <button className="danger" onClick={() => confirmReset()}>
                Reset local data
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
