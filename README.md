# NeuroHack

**Three brain-data challenges, three prizes.**
CTU, Prague · March 2027 · Hybrid (on site and online)

NeuroHack is an open-data neuroscience hackathon. Teams pick one of three independent challenges, each built on an openly licensed EEG dataset with its own task, leaderboard and prize. This repository contains the event website, which is served with GitHub Pages.

**Live site:** `https://<your-username>.github.io/<repository-name>/` *(replace with your link)*

---

## Contents

- [The challenges](#the-challenges)
- [What is on the website](#what-is-on-the-website)
- [Repository structure](#repository-structure)
- [Previewing locally](#previewing-locally)
- [Editing the website](#editing-the-website)
- [Deploying with GitHub Pages](#deploying-with-github-pages)
- [Known limitations](#known-limitations)
- [Datasets and references](#datasets-and-references)
- [Organisers](#organisers)

---

## The challenges

| Track | Challenge statement | Input → target | Metrics | Baseline |
|---|---|---|---|---|
| **A · Rock, Paper, Scissors** | Develop ML and DL models to decode a player's upcoming Rock-Paper-Scissors choice from pre-response EEG signals. | EEG from the pre-response decision period → rock, paper or scissors | Balanced accuracy, macro-F1 | Regularised LDA from the original paper |
| **B · PD-EEG** | Can resting-state EEG predict Parkinson's disease motor severity during walking? | Train: resting-state EEG → UPDRS Part III. Test: walking-state EEG → UPDRS Part III | MAE, RMSE (k-fold cross-validation) | No published severity baseline; organiser baseline to be shared |
| **C · COVID dataset** | Coming soon | To be announced | To be announced | To be announced |

### A · Rock, Paper, Scissors
EEG hyperscanning data from 62 participants (31 pairs) playing a computerised version of the game. The original study used regularised LDA to decode current and previous responses of both players and reported above-chance decoding, but did not compare multiple ML/DL architectures. Its Markov chain model predicts responses from previous choices only, so it serves as a behavioural reference rather than an EEG classifier.

### B · PD-EEG: Parkinson's disease
Resting-state and walking-state EEG from people with Parkinson's disease. Earlier work used this data for unsupervised subtyping and for PD-vs-control classification (NeuroAtten-PD reached 0.84 balanced accuracy). Neither study predicts motor severity, which is what this challenge asks for, and testing on walking EEG makes it a cross-condition problem.

### C · COVID dataset
The dataset and challenge statement are being finalised.

---

## What is on the website

The site is a single page with these sections, in order:

1. **Hero:** moving backdrop of 3D-shaded neuroscience icons behind a frosted-glass title card
2. **What is NeuroHack?:** event overview, key facts and the four steps to take part
3. **Competition timeline:** vertical timeline whose red line fills as you scroll
4. **Competition path:** four clickable steps: Problem track, Participant guide, Prizes, Auditing
5. **Choose your challenge:** swipeable card slider for the three tracks
6. **Challenge brief:** tabbed details for the selected track (Overview, Dataset, Challenge, Evaluation, Resources)
7. **Participant guide:** how to take part on site or online
8. **Prizes:** one prize per track
9. **Auditing:** how top submissions are verified before winners are named
10. **Challenge finder:** a three-question quiz that suggests a track
11. **Sponsors:** tiered placeholder logo slots
12. **FAQ**
13. **Register your interest:** form with challenge and participation-mode choice

The page is mobile-responsive, supports light and dark mode (it follows the visitor's system setting), works with the keyboard, and turns off animation for visitors who have enabled reduced motion.

---

## Repository structure

```
.
├── index.html   # The whole website: HTML, CSS and JavaScript in one file
├── .nojekyll    # Tells GitHub Pages to serve the files as they are
└── README.md    # This file
```

There is no build step and no dependencies to install. The only external resource is the Inter font from Google Fonts. All icons and illustrations are inline SVG.

---

## Previewing locally

Open `index.html` directly in a browser, or serve the folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

---

## Editing the website

All content lives in `index.html`. Static text (About, Participant guide, Auditing, FAQ) is plain HTML; search for the section by its `id`. Repeated content is generated from small JavaScript arrays near the bottom of the file:

| What to change | Search `index.html` for | Notes |
|---|---|---|
| Challenge details | `const C=[` | One object per track: `title`, `short`, `q` (challenge statement), `overview`, `stats`, `dataset`, `task`, `metric`, `res` (resources). Set `soon:true` to show a track as "Coming soon". |
| Timeline milestones | `const T=[` | Each row is `[when, title, description]`. Add `1` as a fourth item to highlight a key milestone. |
| Sponsor slots | `Sponsors (placeholders)` | Each tier is `[name, number of slots, height in px]`. |
| Quiz questions | `const Q=[` | Each answer points to a track id: `rps`, `pd` or `covid`. |
| Event facts (location, date) | `class="where"` | Also in the footer. |
| Colours | `:root{` at the top | `--red` is the accent; `--bg`, `--card` and `--ink` are the base tones, each with a light and dark value. |

### Publishing the COVID challenge
In `const C=[`, find the object with `id:'covid'`, remove `soon:true`, and add the same fields the other tracks use (`overview`, `stats`, `dataset`, `task`, `metric`, `res`). Copy the PD-EEG object as a template.

### Adding sponsor logos
1. Create a `logos/` folder and add each logo (SVG or PNG on a transparent background works best).
2. In the sponsors script, replace the placeholder tile for each slot with an image, for example:
   ```html
   <div class="logo-ph"><img src="logos/sponsor-name.svg" alt="Sponsor Name" style="max-height:60%;max-width:80%"></div>
   ```
3. Remove the "Placeholder logos" note under the section.

---

## Deploying with GitHub Pages

1. Push changes to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and save.
4. The site updates within a minute or two of each push.

To use a custom domain, add it under **Settings → Pages → Custom domain** and create the DNS record GitHub shows you.

---

## Known limitations

- **Registration does not send data anywhere yet.** The form validates input and shows a confirmation, but entries are saved only in the visitor's own browser. Before opening registration, connect the form to a service such as Google Forms, Formspree or Tally, or replace it with a link to an external form. The submit handler is in the script under `Form`.
- **Placeholder content** to update before launch: exact timeline dates, prize details, the PD-EEG organiser baseline, links to the PD-EEG papers and dataset, sponsor logos, and the COVID track.

---

## Datasets and references

- **Rock, Paper, Scissors:** Moerel, D., Grootswagers, T., Chin, J. L. L., Ciardo, F., Nijhuis, P., Quek, G. L., Smit, S., & Varlet, M. (2025). *Neural decoding of competitive decision-making in Rock–Paper–Scissors.* Social Cognitive and Affective Neuroscience, 20(1), nsaf101. https://doi.org/10.1093/scan/nsaf101
- **PD-EEG:**
  - *Electroencephalography-Based Clustering Reveals Robust Neurophysiological Subtypes in Parkinson's Disease.* (dataset paper)
  - *Attention-Guided Rest–Walk EEG Modeling for Parkinson's Disease Classification Using CNN Features and Transformer Encoding.* (benchmark paper, NeuroAtten-PD)
- **COVID dataset:** to be announced.

Please cite the original dataset papers in any work that uses these data, and follow each dataset's licence.

---

## Organisers

NeuroHack is organised by the AiD group at the Czech Technical University in Prague (CTU).
Questions about the event, the challenges or sponsorship: contact the organising team.
