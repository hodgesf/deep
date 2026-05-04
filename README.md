# Pathway-Supervised Mediator GNN — explainer site

Static site with the proposal's technical deep-dives, an interactive TODO list, and per-section walkthroughs. Designed to deploy to GitHub Pages with no build step.

## Deploy to GitHub Pages

1. Create a new GitHub repo (public or private — Pages works on free for both).
2. Push this folder's contents to the repo's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "initial site"
   git branch -M main
   git remote add origin git@github.com:<your-user>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder: `/ (root)`**. Save.
4. Wait ~30 seconds. Your site will be at `https://<your-user>.github.io/<repo>/`.

The `.nojekyll` file is included so GitHub Pages serves the files exactly as-is (no Jekyll preprocessing).

## File map

| file                              | purpose                                                          |
|-----------------------------------|------------------------------------------------------------------|
| `index.html`                      | landing page, links to everything                                |
| `todo.html`                       | interactive TODO list, persists state in localStorage            |
| `pipeline.html`                   | end-to-end training pipeline · current vs proposed               |
| `candidate_space.html` (§ 1)      | how Π(g,p) and members are constructed                           |
| `attention.html` (§ 2)            | sparsemax + top-k step by step                                   |
| `pathway_supervision.html` (§ 3)  | L_path mechanics                                                 |
| `counterfactual.html` (§ 4)       | L_cf — training-time counterfactual margin                       |
| `environments.html` (§ 5)         | env construction and rotation                                    |
| `explanation_invariance.html` (§ 6) | L_inv KL across environments                                  |
| `vrex.html` (§ 7)                 | V-REx prediction-invariance                                      |
| `strict_bottleneck.html` (§ 8)    | β = 0 architectural commitment                                   |
| `identifiability.html` (§ 9)      | the 3-axis funnel                                                |
| `six_loss.html` (§ 10)            | all six terms in one place                                       |
| `proposal_explainer.html`         | one-pager summary (older overview document)                      |
| `styles.css`                      | shared stylesheet                                                |
| `nav.js`                          | injects the top navigation bar on every page                     |
| `proposal.md`                     | the source proposal text                                         |
| `.nojekyll`                       | tells GitHub Pages not to process with Jekyll                    |

## Local preview

```bash
# any of these work:
firefox index.html
python -m http.server 8000  # then open http://localhost:8000
```

## TODO list state

The interactive TODO at `todo.html` saves checkbox state in your browser's `localStorage` under the prefix `todo_v1_`. It persists across reloads but is per-browser and per-domain — clearing site data in browser settings will reset it. Use the **Reset all** button on the page to clear without touching site data.

## Updating the nav

Edit `nav.js`. Every page picks up the change automatically on next reload.
