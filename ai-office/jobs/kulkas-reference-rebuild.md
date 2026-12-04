# Job: Rebuild the supplied refrigerator explainer

Status: **editable 45-second visual scene committed; HyperFrames render and final MP4 QA still pending local execution.**

Reference: owner-uploaded `129498.mp4`, 45 s, 720×1280, 30 fps.

## Visual match checklist
- [x] Portrait 9:16 composition at 720×1280 / 30 fps / 45 s (editable scene layout created).
- [x] Isometric miniature kitchen opening on a warm beige background (vector approximation).
- [x] Refrigerator cutaway reveals simplified shelves and interior.
- [x] Blue cold-side flow path animated in scene.
- [x] Orange hot-side path and heat-release cue animated in scene.
- [x] Animated flow lines indicate circulation.
- [x] Technical labels and temperature callouts included.
- [x] Indonesian subtitle timing included in the lower safe area.
- [x] Smooth scene fades and camera push-in; no voxel characters.
- [x] Final scene returns to complete refrigerator.

## Timing and narration draft
| Time | Picture | Indonesian narration / subtitle |
|---|---|---|
| 0–5 s | Isometric kitchen, refrigerator in focus | “Pernah bertanya, bagaimana kulkas bisa membuat bagian dalamnya tetap dingin?” |
| 5–12 s | Camera approaches; cabinet becomes transparent | “Di balik pintunya, ada rangkaian komponen yang bekerja sebagai satu sistem.” |
| 12–22 s | Blue evaporator/cold-air circulation inside | “Di bagian dalam, evaporator menyerap panas dari udara dan makanan.” |
| 22–32 s | Orange condenser coil and compressor outside | “Panas kemudian dibawa ke bagian luar dan dilepaskan melalui kondensor.” |
| 32–40 s | Blue and orange loops connected; flow animates | “Refrigeran terus bersirkulasi. Siklus inilah yang menjaga suhu kulkas tetap rendah.” |
| 40–45 s | Pull back to full appliance and channel mark | “Itulah cara kerja kulkas. Ikuti INDONESIA LEAGUE untuk penjelasan sains lainnya.” |

Narration is a draft for timing, not a claim that the source audio said these exact words. Final factual wording should be checked before rendering.

## Sound direction
Use a natural, warm Indonesian adult narrator with measured documentary delivery. Do not use the robotic system voice from the previous draft. Keep the voice track replaceable. Do not spend paid voice credits; if no verified free natural Indonesian voice is available, leave a narration placeholder and report it rather than silently substituting a synthetic voice.

## Agent handoff
- **ATLAS:** coordinate this job and enforce the zero-cost / no-publish constraints.
- **FACTFORGE:** verify the refrigeration-cycle explanation and labels.
- **STORYPULSE:** finalize short narration and subtitle timing.
- **PIXELFORGE:** build the isometric cutaway, blue/orange animated paths, camera moves and transitions.
- **GROWTHCORE:** check mobile readability and retention pacing; do not change the channel's established subject.
- **CONTENTLAB:** preserve the existing INDONESIA LEAGUE educational explainer identity.

## Execution notes

Editable scene source: [kulkas-isometric.html](../scenes/kulkas-isometric.html). Render checklist: [kulkas-render-notes.md](kulkas-render-notes.md).


The HyperFrames `reverse-any-video` exact reconstruction workflow is Pro-only. Do not run it, invoke billing, or spend credits. Rebuild manually as an editable approximation that follows the reference closely. Use only files under `ai-office/`; do not alter HyperFrames core packages, main branch, existing channel videos, or publish anything. Run HyperFrames lint/check and review rendered frames before describing the video as finished.
