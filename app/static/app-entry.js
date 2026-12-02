import { viewerApi } from "./viewer-api.mjs?v=20261108-state-fixes";
import * as schoolAreaTiles from "./school-area-tiles.mjs?v=1.0.2";
import { installDeliveryInfo } from "./delivery-info.mjs?v=20261030-freshness-inline-1";
import { installCompactShell } from "./compact-shell.mjs?v=20261202-viewer-navigation";
import { suppressGardenHouseDuplicates, sourceOnlyGardenFeatures } from "./register-search-core.mjs?v=20261108-garden-search-2";


const renderer = import("./vendor/maplibre/maplibre-gl.mjs");
window.schoolViewerApi = viewerApi;
window.schoolAreaTileModule = schoolAreaTiles;
window.suppressGardenHouseDuplicates = suppressGardenHouseDuplicates;
window.sourceOnlyGardenFeatures = sourceOnlyGardenFeatures;
void installDeliveryInfo(viewerApi);
window.maplibregl = await renderer;
await import("./source-evidence.mjs?v=20261202-viewer-navigation");
await import("./app.js?v=20261202-viewer-navigation");
installCompactShell();
