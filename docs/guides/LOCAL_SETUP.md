# Run the QuizArena internal preview

## Start the app

1. Install Node.js 24 LTS, which includes npm. Open a terminal in the QuizArena repository.
2. Run `npm ci` to install the locked dependencies.
3. Run `npm run dev:preview`. Open <http://localhost:3000> once Next.js prints its ready message. Use the port shown in the terminal if 3000 is already occupied.
4. Choose **Get started**. Pick an avatar and nickname, choose or skip interests, and complete or skip the tutorial. A successful run opens Home and shows the **Internal preview · Unverified questions** notice.
5. Press Ctrl+C in the terminal to stop the server.

The app saves your profile and theme in this browser. Use **Profile → Open settings → Reset local data** to start over in the current edition. If the browser blocks storage, choose **Use temporary mode** to try onboarding for that visit.

## Run the checks

Use `npm run lint`, `npm run typecheck`, and `npm run test:unit`. With Python 3 available, run `npm run content:check` to check the canonical question bank and its category copies.

For browser checks, use `npx playwright install chromium` if Chromium is unavailable, then run these commands in order:

```sh
npm run build:preview
npm run test:integration
npm run test:e2e
```

The preview build writes static files to `out-preview/`. The browser checks serve that directory on local port 4173 and capture Phase 1 screenshots under `docs/qa/phase-1/`.

The public command `npm run build` currently stops at the content approval check. All 200 questions are pending review. The preview command is the supported way to review the app at this stage.
