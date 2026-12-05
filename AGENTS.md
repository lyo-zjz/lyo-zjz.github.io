# Agent Rules

1. Inspect `project.blueprint.json` and `project.catalog.json` before changing the project.
2. The execution owner chooses an approved workspace under Workspace Roots: new workspaces use the device user's Documents directory (Oracle: `/data/Documents`). Preserve existing workspaces.
3. GitHub `https://github.com/lyo-zjz/Junze-Homepage.git` is the authority; `win-desktop-codex:N:/Git/zjz-homepage.git` is the sole NAS backup. Repository creation, clone and publication require the existing Git owner.
4. Keep versioned text and code in Git; declared source roots are `src/`, `tests/`, `docs/`.
5. Keep large, binary, raw, and generated objects in `s3://repos/zjz-homepage/` roots only: `assets/`, `artifacts/`.
6. Storage and PostgreSQL resources are declarations, not completed provisioning or access grants. Their existing owners prepare them explicitly.
7. Keep PostgreSQL migrations in Git at `schema/migrations`; never store credentials in Git or S3.
8. Complete the catalog's requirements and Git verifiers before explicit registration by the Project Registrar. Do not write registry rows directly or infer acceptance from Task status.
