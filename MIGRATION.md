# Portfolio visual migration

The owner supplied the original HTML from his Pomelo portfolio and asked for the same visual and launch behaviour at the existing custom domain. The client-side visual bundle and styles were recovered from that public site. The standalone build intentionally omits the hosted platform's telemetry, credit/primitive hooks, toolbar, and inline runtime. All visual assets are local. The original WebGL launch camera, model, scroll sequence, milestone pins, telemetry and project layout are preserved; The original four desktop and mobile GLB rocket models and all original Earth JPEG textures are bundled locally, byte-for-byte. The complete visual module is compressed at build time and loaded locally using the standard browser DecompressionStream API. The supplied CV and verified profile/project data are separate source of truth.

Run npm run build to generate dist, and npm run preview after the build to view it. The old React implementation is retained in src; the active build uses vendor/launch-runtime.template.gz with four explicit data bindings from src/data/portfolioData.js. Editing experience, skills or projects there and rebuilding updates the portfolio. Edit public/pomelo/launch.css to tune styling.

Hack font notices are included in public/pomelo/HACK-LICENSE.txt and in the font files; the upstream runtime retained the bundled library code and notices from the export.

The model loader requests both booster and upper-stage GLBs, using the lower-detail variants on mobile. A failed model request is surfaced in the console and the stage data attribute.
