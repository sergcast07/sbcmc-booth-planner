# Venue map (from the SBCMC app)

`sbcmc-map.js` is the SBCMC mobile app's own floor-map and walking-route code
(`sbcmc-app/lib/floorMaps.ts`, `lib/walkRoute.ts`, `lib/walkGraphDefault.ts`) compiled for the
web, unchanged, and the PNGs are the app's map images (`sbcmc-app/assets/maps`). The volunteer
pages use it so their maps and walking routes are the same as the app's. Rooms, the walking
network and the restroom/elevator markers are read live from the app's database.

Rebuild after the app's map code or images change (from this folder):

    npx esbuild@0.28.2 build-entry.ts --bundle --format=iife --global-name=SBCMCMap \
      --loader:.png=file --loader:.jpg=file --public-path=/venue-maps '--asset-names=[name]' \
      --outdir=out --target=es2018
    mv out/entry.js sbcmc-map.js && mv out/*.png . && rmdir out

Then bump `?v=` on the script URL in index.html (`vmLoad`).
