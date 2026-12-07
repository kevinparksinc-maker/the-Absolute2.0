# The Absolute — structural repair handoff

Base: uploaded source archive, commit 8f325a6. This is a local source revision, not a Git commit, APK, deployed service or certified production build.

## Changes

- Added independent equatorial MC and IC to calculated local charts, master snapshot/evidence, wheel, diamond, placements and focused-reading lookup. The IC is exactly opposite MC. The MC uses mean local equatorial meridian angle (UT Greenwich mean sidereal angle plus east-positive geographic longitude), with no ecliptic obliquity correction. This is a custom equatorial angle, not the conventional ecliptic MC. It is not a replacement for the sunrise ASC and does not alter the Equal House cusps. Local angles remain unavailable in date-only God View and at geographic poles. Mean meridian is an explicit implementation choice, not a fully invariant epoch solution.
- Added standalone Divisional Charts and 36 Decans tabs in Profile Chart. D1/D2/D3/D9/D10 run the existing deterministic projection function locally without an AI or network request once a natal chart is calculated. No changes to the divisional formulas. The new decan panel shows personal placements, the complete 36-sector reference and separately identified Chaldean faces.
- Centralized primary elemental-family decan calculation in shared/hybrid.ts. Shared overlay, master Canon, atlas and focused reading now use the same primary labels/rulers. Chaldean face dignity remains distinct. Fixed minute rounding across degree/sign boundaries.
- Removed GitHub synchronization and workspace-download controls from public navigation. Kept the existing developer source tools in the repository, but require authenticated administrator for sync and ZIP endpoints in both development and production. No GitHub operation was performed.
- Preserved the existing sunrise anchor, 15 degrees/hour rotation, Equal House cusps, stellar catalog and ephemeris flags. Added explicit reference provenance to chart validation and master metadata. No silent global coordinate conversion.

## Verification performed

- All 36 elemental rulers, interval/wrap boundaries, separate Chaldean face labels and Canon cross-checks passed by directly executing source functions with a local TypeScript transpiler.
- 360 MC/IC opposition cases passed; J2000 noon Greenwich fixture passed; sunrise ASC fixture remained 45 degrees.
- 7,200 divisional projections (1,440 inputs x 5 charts) passed structural assertions for 12 houses, placement preservation and house range.
- Independent Python Swiss Ephemeris 2.10.03 comparison of mean meridian formula, for November 20 at 16:06 UT in 1900, 1986, 2000, 2026 and 2100: maximum absolute difference ~0.001005 degrees. This is a sampled check, not universal accuracy certification.
- Frame diagnostic: for November 20 at 16:06 UT, Sun XY angle in the existing of-date flags minus a J2000 non-nutated equatorial reference was -0.19206 degrees (1986), +0.00794 degrees (2000) and +0.39092 degrees (2026). This verifies that the existing axes are not numerically invariant. It does not prove that the user's symbolic stellar anchors are erroneous. A globally invariant epoch would require an explicit model decision and recalibration of all affected coordinates. Existing planet/star calculations intentionally unchanged.
- Added server/structuralRepair.test.ts regression tests. Existing Android prerequisite script passed (not native APK validation).
- TypeScript syntax transpilation on modified source files passed; full semantic type check, Vitest suite, browser rendering, API calls and production build could not be run because npm offline installation failed (ENOTCACHED: @types/archiver). No claim that the whole application builds or is production-ready.

## Next steps in the new workspace

1. Import the complete ZIP as source; retain the original backup.
2. Install dependencies using the project's lockfile/package-manager workflow. Configure the new environment's own secrets, database and AI-provider settings separately. Do not upload API keys in a ZIP.
3. Run the project's check, test and build scripts. Resolve any failures before deployment. Test local charts and God View, wheel/diamond, new tabs, focused readings and administrator restrictions on a real Android device.
4. The earlier audit's remaining conversation-persistence, account-history isolation, provider capacity, storage-proxy authorization, standalone fixed-star synthesis policy, invariant-epoch migration and APK packaging concerns are outside this focused repair and remain open. The underlying Orrery crash is not reproduced or fixed by this patch.
