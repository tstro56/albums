# My albums: how to change this page

This is a live page that its owner uses every day on an iPhone, a Samsung tablet and a PC. `main` is what they see.

**Never push to `main` yourself.** Commit, then run:

    bash checks/publish.sh

It runs the quick checks, sends the change to the `check` branch, waits for GitHub to run every check in Chrome's and Safari's engines, and only then updates `main`. If it stops, fix the cause. Do not go around it or loosen a check to get through. If it says "still checking", run `bash checks/publish.sh wait`.

- Raise a file's `?v=` number in `index.html` whenever that file changes, or devices keep the old copy.
- When the owner reports a bug, first add a check that fails because of it, then fix it.
- Look at screenshots too (phone upright and sideways, tablet, PC). The checks catch breakage, not ugliness.
- The checks use a made-up Spotify account. Never sign in, play music or change the owner's Spotify to test.
- Real iPhone behavior (notch, Home Screen app, swipe feel) can only be confirmed on the iPhone. Say so when a change depends on it.

Needs: `pip install playwright pillow` and a Chromium for Playwright.
