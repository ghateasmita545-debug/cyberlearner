# Cyber Dragon assets

This folder is the dedicated location for CyberTech dragon companion visuals.

## Current system

- `cyber-dragon-baby.svg` — an original cute, soft-shaded Baby-stage concept asset.
- `src/components/dragon/CyberDragonArt.jsx` — the default stage/mood-aware visual.

`CyberDragonArt` renders the same recognizable character through all stages:

- `egg` → `baby` → `teen` → `guardian`
- `idle` → `happy` → `thinking` → `celebrating`

The stage and mood IDs are defined in `src/data/dragonData.js`.

## Replacing the visual

The default rendering lives in `CyberDragonArt`, so pages do not duplicate dragon artwork. To replace it with a final high-quality 3D render:

1. Add the new image (PNG, WebP, or SVG) to this folder.
2. Pass it as `imageSrc` to `DragonDisplay`, for example:
   ```jsx
   <DragonDisplay imageSrc={finalBabyRender} stage="baby" mood="idle" />
   ```
   or change the default rendering in `DragonDisplay.jsx`.
3. No Home dashboard layout changes are needed.

For a full multi-stage asset set, add one file per stage and map them in `DragonDisplay` (or in a small `dragonAssets.js` module). Keep the visual isolated there so future customization can swap assets without touching page layouts.

## Design direction

Cute + adorable + soft 3D + futuristic cyber companion. Keep dark navy body, soft blue highlights, subtle circuits, small red accents, big friendly eyes, chubby proportions, small rounded horns/wings, and a clean warm environment.