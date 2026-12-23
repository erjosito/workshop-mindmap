# Repository instructions

For topic slides, explanatory notes, translations and relationship learning
notes, follow [EDITORIAL_GUIDELINES.md](EDITORIAL_GUIDELINES.md). Read the actual
mapped knowledge-base article and reconcile important knowledge in both
directions without regenerating independently authored articles.

Deploy every completed repository change to the existing production Azure Static
Web App before reporting it complete. Run the relevant validation, open or
update a pull request targeting `main`, and merge it after the required
**Validate mindmap** check passes. Do not bypass branch protection or deploy
directly from a session branch. Changes merged into `main` trigger the
**Publish to Azure** job in `.github/workflows/deploy.yml`.

Confirm that the publish job succeeded for the merged revision and verify the
changed behavior or assets on the
[production site](https://calm-island-080c9d703.8.azurestaticapps.net/). If
publishing or verification is blocked, report the blocker instead of calling
the change deployed.
