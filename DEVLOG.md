# Devlog

A day-by-day record of building riff-game: what I did and what I learned. Newest entries at the top.

<!--
Copy this for each new entry:

## YYYY-MM-DD: Short title

**What I did**
-

**What I learned**
-

**Next**
-
-->

## 2026-12-26: A fretboard on screen

**What I did**
- Replaced the Vite starter page with a full-screen React Three Fiber canvas: a camera, ambient and directional light, OrbitControls and drei's fps counter.
- Wrote `fretX(n, scaleLength)` and got its three Vitest tests passing.
- Built the `Fretboard` component: a rosewood neck, 15 frets, 6 strings, and inlay dots at frets 3, 5, 7 and 9 with a pair at 12.
- Moved the repeated dot code into a small `Dot` component.

**What I learned**
- A mesh is a geometry (the shape) plus a material (the surface). The mesh goes on the outside. I had them the wrong way round for the strings at first.
- `boxGeometry` takes width, height and depth along x, y and z. A box is centred on its position, so I had to move the neck by half its length to start it at the nut. Heights work the same way: a 0.2 tall neck at y = 0 has its top at 0.1.
- `.map()` gives back a new array and leaves the old one alone. At first I threw the result away. It has to be saved and put in the JSX as `{frets}`.
- Every item from `.map()` needs a `key`. React reads `key` itself and never passes it to the component, so `Dot` doesn't need it in its props.
- Cylinders stand upright along y. The strings needed a quarter turn, `Math.PI / 2`, because three.js measures rotation in radians. The dots are flat discs, so they needed no turn at all.
- Picking 1 unit = 10 cm made sizes easy to guess from a real guitar.
- ESLint rejects `var`, and the deploy runs lint first, so one stray `var` would have stopped the live site updating.

**Next**
- Claude's part of milestone 1: wood and metal materials, better lighting, and a camera that frames the neck on phones.
- Merge the pull request and check the live site.

## 2026-12-25: 3D packages, tests and a visual direction

**What I did**
- Installed three.js, React Three Fiber, drei and @react-three/postprocessing.
- Added Vitest and an `npm run test` script.
- Picked a visual direction: "after-hours stage" (deep indigo room, rosewood neck, amber and magenta glow).

**What I learned**
- npm checks *peer dependencies*: versions a package needs its neighbours to be. `postprocessing` only supports `three` below 0.188, so installing the latest `three` failed. Pinning `three` to 0.187 fixed it, without using `--force`.
- three.js doesn't ship TypeScript types, so `@types/three` adds them. Its version should match `three`.
- For a version starting with `0.`, `^0.187.0` only allows 0.187.x patch updates, so `three` won't jump to 0.188 by surprise.
- Packages can also require a Node version (their `engines` field). Vitest 5 needs Node 22.12+, and I'm on Node 20, so npm installed Vitest 4 instead.

**Next**
- Milestone 1: the 3D fretboard. Write `fretX` and its first test.

## 2026-12-16: Deployed to GitHub Pages

**What I did**
- Added a GitHub Actions workflow that lints, builds and deploys the site on every push to `main`.
- Made the repo public so GitHub Pages is free, and turned Pages on with GitHub Actions as the source.
- Kept Claude Code's local files (`.claude/`, `CLAUDE.md`) out of git with `.gitignore`.

**What I learned**
- A GitHub Actions workflow is a YAML file in `.github/workflows/` that runs commands on GitHub's servers when something happens, like a push.
- GitHub Pages serves a project at `/<repo-name>/`, so Vite needs `base: '/riff-game/'` or asset links break. Paths written inside JSX need `import.meta.env.BASE_URL`.
- Changing workflow files needs a GitHub token with the `workflow` scope. Signing in with the `gh` CLI gives one.
- Merging work through a branch and pull request keeps `main` clean, and the site redeploys on each merge.

**Next**
- Add the 3D packages.
