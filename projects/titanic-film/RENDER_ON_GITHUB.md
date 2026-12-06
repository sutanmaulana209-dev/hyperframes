# Titanic Film — GitHub Render

The Titanic composition, Indonesian narration script, and 10 scene prompts are stored in `projects/titanic-film/`.

## Render the MP4 on GitHub

A GitHub Actions workflow has been added at `.github/workflows/render-titanic.yml`.

- It installs the HyperFrames renderer on a GitHub-hosted Ubuntu runner (so it does not depend on the restricted npm cache in the earlier sandbox).
- It validates the composition, renders the MP4, verifies the output, and uploads it as a downloadable Actions artifact.
- It can run manually from the repository's **Actions → Render Titanic Film → Run workflow**.
- It also runs when files under `projects/titanic-film/` change on the `main` branch.

The workflow is committed configuration, not proof of a completed render. The MP4 exists only after a GitHub Actions run succeeds. Rendering may take time and uses GitHub Actions minutes.
