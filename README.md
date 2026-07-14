# GVCC Learning Portal - Assignment Submission

This is a video learning portal built for the GVCC developer assignment. It handles user registration/login, video streaming with in-app controls, bookmarking specific timestamps with notes, and browser-level screenshot protection.

## Core Features

* **In-app Video Player:** Stream course videos directly inside the web app. Custom play/pause controls are synced with the player state.
* **Bookmark Management:** Set bookmarks at any timestamp with custom titles and text notes. Bookmarks persist via localStorage (and MongoDB if configured). Click any bookmark in the sidebar timeline to seek the video player to that timestamp.
* **User Profile & Navigation:** Beautiful top navigation bar showcasing the currently logged-in user's initials, name, and email.
* **Security & Screenshot Deterrence:**
  * Intercepts screenshot key combinations (`PrintScreen`, `F12`, `Ctrl+P`, `Ctrl+Shift+I/J/C`, `Win+Shift+S`, `Cmd+Shift+3/4`).
  * Disables right-click context menu and text selection on protected player content.
  * Hides the player content (`Content protected` overlay) immediately if the user switches browser tabs or if the window blurs (e.g. when opening a screenshot tool).
  * Smart detection: The overlay will NOT trigger when the user clicks controls directly inside the player iframe.

## Tech Stack
* **Frontend:** React 19, Tailwind CSS, Motion/GSAP (for UI transitions), React Player
* **Backend:** Express API (supports optional MongoDB sync, defaults to LocalStorage fallback if MongoDB URI isn't configured)

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Dev Server:**
   This command spins up both the React frontend and the Express backend concurrently:
   ```bash
   npm run dev
   ```

3. **Open in Browser:**
   Go to: `http://127.0.0.1:5176` (or the local port shown in your terminal).

## Optional environment setup

If you want to run the app with a local MongoDB database instead of localStorage fallback, create a `.env` file at the root of the project:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/gvcc_learning_portal
JWT_SECRET=some-secret-key
```

## How to Test the Flow

1. Register an account using the **Signup** tab (requires name, email, password matching the rules, and a quick CAPTCHA answer).
2. Log in with the registered credentials.
3. Select a course from the library grid at the bottom.
4. Interact with the video player:
   * Click **Play / Continue** to start.
   * Mouse over the player and play/seek.
   * Click **Bookmark** to save a moment, view it in the sidebar timeline, and click it to jump back to that timestamp.
5. Test screenshot protection:
   * Try opening developer tools (`F12`), triggering print (`Ctrl + P`), or pressing `Print Screen`.
   * Try taking a snippet (`Win + Shift + S`) or clicking away to another window—the **Content protected** overlay will show up.
   * Dismiss the overlay by clicking anywhere on the overlay screen once you focus back on the tab.
