# ALTUS website concept

Source of the redesign concept published at https://altus-koncept.vercel.app.
This branch is independent of `main` (the BlueGrid site) and shares no history with it.

- `src/build.mjs`: generates the nine static pages
- `src/site.css`, `src/site.js`, `src/gl.js`: readable styles, scroll choreography and the WebGL ribbon
- `dist/`: minified copies of those three files, used by the deployment
- `media/intro.mp4`: the 3D logo film played as the intro
- `build.sh`: builds the site into `./public` (`VER=<version> sh build.sh public`)
