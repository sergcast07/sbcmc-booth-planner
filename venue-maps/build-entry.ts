// Planner build of the SBCMC app's own floor-map and walking-route code (sbcmc-app/lib). Do not edit
// the output by hand: rebuild from the app so the map and routes stay identical to the app's.
export { AREA, CAMPUS_LEVELS, CAMPUS_SIZE, STITCH, STITCH_SEP, STITCHED, AMENITIES, stitchPoint, stitchRect, pinLevel } from '/Users/sergio/sbcmc-app/lib/floorMaps';
export { findRoute, parseWalkGraph, entrances, viaPhrase } from '/Users/sergio/sbcmc-app/lib/walkRoute';
export { DEFAULT_WALK_GRAPH } from '/Users/sergio/sbcmc-app/lib/walkGraphDefault';
export const DEFAULT_ENTRANCE = 'ent_atr'; // sbcmc-app/lib/startPoint.ts
export const LEVEL_COLOR: Record<string, string> = { '1': '#0033a1', '2': '#f6a800', '3': '#c25a00' }; // components/InteractiveMap.tsx
