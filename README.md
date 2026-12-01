# Portfolio Development Skills for Google Antigravity

A workspace-scoped skill pack for a personal portfolio with a public read-only site and a private administrator area for content management.

## Included
- `AGENTS.md` — short workspace-wide constraints and lean execution rules.
- `docs/PORTFOLIO_REQUIREMENTS.md` — product and security assumptions.
- 10 focused skills: project discovery, frontend, backend/API, database, authentication/security, admin CRUD, testing/debugging, deployment/operations, Git review, and portfolio content/SEO.
- `scripts/validate_skill_pack.py` — checks basic skill structure and required frontmatter.

## Install into an existing project (Windows)
1. Back up the project's existing `AGENTS.md` and `.agents/skills/` if present.
2. Extract this ZIP into the **portfolio repository root**, not `src/` and not a nested duplicate folder.
3. Merge the provided `AGENTS.md` with existing workspace instructions. Do not blindly overwrite project-specific rules.
4. Merge `.agents/skills/` with existing skills. Do not delete skills already in use.
5. Reload/reopen the workspace in Antigravity. If the skills do not appear immediately, start a new conversation and check the Customizations/Skills view.

Expected layout:

```text
<portfolio-repository>/
├── AGENTS.md
├── docs/PORTFOLIO_REQUIREMENTS.md
└── .agents/skills/<skill-name>/SKILL.md
```

Antigravity's workspace skill location is `.agents/skills/<skill-name>/SKILL.md`. The global location is `~/.gemini/config/skills/`, but this pack is intentionally workspace-scoped because it is tailored to this portfolio.

## How to invoke
Skills may be selected automatically from their descriptions or invoked manually by slash command. Examples:

```text
/project-discovery Map the current repository. Do not modify files.
/portfolio-frontend Add a responsive project-card component using the existing stack.
/admin-content-crud Implement editing for an existing project. Preserve server-side authorization.
/auth-security Review whether project write endpoints reject anonymous requests.
/testing-debugging Diagnose this exact build error. Do not refactor unrelated code.
/git-change-review Review only changes from the current task. Do not stage or commit.
```

Use one skill per focused task where possible. A task spanning multiple areas may need two skills, e.g. `admin-content-crud` + `auth-security`.

## First-run sequence
1. Start a new conversation.
2. Invoke `/project-discovery` and ask for a read-only map of the repository.
3. Review the findings and correct mistaken assumptions.
4. Keep the stack and architecture already in the repository; these skills do not mandate React, Next.js, Node, a database, ORM, or hosting provider.
5. Implement one small vertical slice at a time.

## Quota-conscious usage
- Skill descriptions are the discovery layer; full `SKILL.md` content is intended to load only when relevant.
- Keep `AGENTS.md` short. Put specialist procedures in the matching skill.
- Do not ask the agent to read every skill for every task.
- Use `/project-discovery` once to establish context, then invoke only the skill needed for the task.
- Avoid combining planning, implementation, redesign, security audit, and deployment into one prompt.
- This pack reduces unnecessary context and task scope; it does **not** guarantee a specific quota reduction. Actual usage depends on model, task complexity, context, and agent/tool activity.

## Validate the pack
From the extracted folder, run:

```powershell
python .\scripts\validate_skill_pack.py
```

The validator checks file presence and basic `name`/`description` frontmatter. It does not validate Antigravity runtime behavior.

## Adaptation note
The actual stack has not yet been inspected. After `/project-discovery`, update product requirements and skill instructions only where the repository requires it. Keep skills concise to preserve their context-efficiency benefit.
