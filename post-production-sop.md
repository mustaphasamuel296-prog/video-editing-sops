# Post-Production SOP & Editing Checklist
A repeatable workflow for taking raw footage from camera cards to final approved delivery without losing files or missing details.

## 1. Ingest & Backup
- [ ] Copy camera cards to the project drive (never cut/move until verified).
- [ ] Create at least one backup copy on a separate drive or cloud storage.
- [ ] Verify total file count and folder size match the original SD/CFexpress card.
- [ ] Use a consistent root folder structure:
  - `01_FOOTAGE/` (subfolders per camera: `CAM_A`, `CAM_B`, `AUDIO`)
  - `02_PROJECTS/`
  - `03_ASSETS/` (music, SFX, graphics, logos)
  - `04_EXPORTS/` (`WIP` and `FINAL`)

## 2. Project Setup & Organization
- [ ] Create the project file inside `02_PROJECTS/` using naming format: `YYYY-MM-DD_Client_ProjectName`.
- [ ] Run the bin organization script (or create bins manually) before importing clips.
- [ ] Set sequence frame rate and resolution to match the primary delivery format (e.g., `1080x1920` @ 30fps for reels, `1920x1080` or `3840x2160` @ 24/30fps for YouTube).
- [ ] Generate proxies if editing heavy 4K/10-bit footage on a slower machine.

## 3. Assembly & Rough Cut
- [ ] Sync multi-cam footage and external audio waveforms.
- [ ] Select usable takes and trim dead air, mistakes, and long pauses.
- [ ] Build the story structure first (hook, context, core message, ending) before adding effects.
- [ ] Add placeholder markers for B-roll, graphics, or music cues.

## 4. Fine Cut, Pacing & Visuals
- [ ] Layer B-roll, cutaways, and motion graphics to maintain visual momentum.
- [ ] Add captions/subtitles with clear, readable styling (stay inside safe margins for vertical video).
- [ ] Double-check lower thirds and titles for spelling accuracy.

## 5. Audio Cleanup & Mix
- [ ] Apply high-pass filter / noise reduction only as needed (avoid robotic artifacts).
- [ ] Balance dialogue peaks around **-12 dB to -6 dB**.
- [ ] Duck background music underneath dialogue (typically **-20 dB to -28 dB**).
- [ ] Add subtle SFX (whooshes, risers, hits) where they support transitions.

## 6. Color Correction & Grading
- [ ] Balance exposure, white balance, and contrast across shots first.
- [ ] Match skin tones and camera profiles across multi-cam angles.
- [ ] Apply a consistent creative grade/LUT as a final polish layer.

## 7. Export & Quality Check (QC)
- [ ] Export review draft to `04_EXPORTS/WIP/` (`H.264`, MP4, Match Source).
- [ ] Watch the **entire** exported video end-to-end with headphones—check for black frames, audio pops, missing fonts, or typos.
- [ ] Confirm file naming before delivery: `ProjectName_v1_Review.mp4`.
- [ ] Once approved, archive the project and clean up unused render/cache files.
