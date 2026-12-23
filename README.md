# NeuroHack 2027

**Three brain-data challenges, three prizes.**

📍 CTU, Prague  ·  📅 March 2027  ·  🌐 Hybrid (on site and online)

🔗 **Website:** `https://<your-username>.github.io/<repository-name>/`

---

NeuroHack is an open-data neuroscience hackathon. Neuroscientists, engineers, data scientists and students work in teams on real brain recordings to answer open research questions.

There are **three independent challenges**. Each has its own openly licensed EEG dataset, its own task, its own leaderboard and its own prize. Teams choose one challenge and compete only against other teams on the same track.

## Contents

- [Key facts](#key-facts)
- [The challenges](#the-challenges)
  - [Challenge A: Rock, Paper, Scissors](#challenge-a-rock-paper-scissors)
  - [Challenge B: PD-EEG](#challenge-b-pd-eeg-parkinsons-disease)
  - [Challenge C: COVID dataset](#challenge-c-covid-dataset)
- [Timeline](#timeline)
- [How to take part](#how-to-take-part)
- [Rules](#rules)
- [Evaluation and auditing](#evaluation-and-auditing)
- [Prizes](#prizes)
- [Sponsors](#sponsors)
- [FAQ](#faq)
- [Datasets and citation](#datasets-and-citation)
- [Organisers and contact](#organisers-and-contact)

---

## Key facts

| | |
|---|---|
| **Venue** | Czech Technical University (CTU), Prague |
| **Date** | March 2027 (exact dates to be announced) |
| **Format** | Hybrid: take part on site or online |
| **Tracks** | 3 independent challenges |
| **Prizes** | 3, one per challenge track |
| **Data** | Openly licensed EEG datasets |
| **Who can join** | Anyone interested in brain data; no EEG experience required |

---

## The challenges

| Track | Question | Input → target | Metrics | Baseline to beat |
|---|---|---|---|---|
| **A · Rock, Paper, Scissors** | Can EEG reveal a player's choice before it is made? | Pre-response EEG → rock / paper / scissors | Balanced accuracy, macro-F1 | Regularised LDA (original paper) |
| **B · PD-EEG** | Can resting-state EEG predict Parkinson's disease motor severity during walking? | Resting EEG (train) / walking EEG (test) → UPDRS Part III | MAE, RMSE | Organiser baseline (to be shared) |
| **C · COVID dataset** | Coming soon | To be announced | To be announced | To be announced |

---

### Challenge A: Rock, Paper, Scissors

> **Challenge statement:** Develop machine-learning and deep-learning models to decode a player's upcoming Rock-Paper-Scissors choice from pre-response EEG signals.

**Background**
Rock-Paper-Scissors looks like a game of pure chance. The best strategy is to play completely at random, yet people don't: they carry over habits from earlier rounds, react to wins and losses, and try to read their opponent.

**Dataset**
EEG hyperscanning data from **62 participants (31 pairs)** who played a computerised version of the game while EEG was recorded from both players at the same time. Each round is logged with both players' choices and the outcome.

**What has been done**
The original study (Moerel et al., 2025) used **regularised LDA** to decode the player's current response, the opponent's current response, and both players' previous responses. It reported above-chance decoding for several targets and time windows. A Markov chain model was used to predict a player's likely response from their previous game choices; this is a behavioural analysis, not EEG classification. The paper did **not** compare multiple ML/DL architectures.

**Task**

| Component | Description |
|---|---|
| Input | EEG recorded during the pre-response decision period |
| Target | Player's eventual choice: rock, paper or scissors |
| Metrics | Balanced accuracy; macro-F1 (chance = 33.3%) |
| Existing baseline | Regularised LDA from the original paper |

---

### Challenge B: PD-EEG (Parkinson's disease)

> **Challenge statement:** Can resting-state EEG predict Parkinson's disease motor severity during walking?

**Background**
Parkinson's disease motor severity is assessed in the clinic with the UPDRS Part III examination. An EEG marker of motor severity could make this assessment more objective and easier to repeat. Testing on walking EEG checks whether a marker learned at rest still holds when the brain is busy with movement.

**Dataset**
EEG recorded from people with Parkinson's disease **at rest** and **while walking**, with UPDRS Part III scores.

**What has been done**
- *Electroencephalography-Based Clustering Reveals Robust Neurophysiological Subtypes in Parkinson's Disease* extracted EEG features and used unsupervised clustering, finding a three-cluster solution with distinct neurophysiological profiles. It is not a machine-learning classification benchmark.
- *Attention-Guided Rest–Walk EEG Modeling for Parkinson's Disease Classification Using CNN Features and Transformer Encoding* developed **NeuroAtten-PD**, an EEG-only framework to distinguish PD patients from healthy controls, and benchmarked it against classical and deep-learning models:

| Model | Balanced accuracy | F1 |
|---|---|---|
| ExtraTrees (best classical) | 0.71 | 0.72 |
| EEGNet-Lite | 0.78 | 0.82 |
| ShallowConvNet-Lite | 0.82 | 0.90 |
| **NeuroAtten-PD** | **0.84** | **0.91** |

Neither study predicts motor severity. That is what this challenge asks for.

**Task**

| Component | Description |
|---|---|
| Training input | Resting-state EEG recordings |
| Training target | UPDRS Part III score |
| Test input | Walking-state EEG recordings |
| Test target | UPDRS Part III score |
| Metrics | MAE, RMSE (lower is better) |
| Evaluation | k-fold cross-validation, each participant in a single fold |

---

### Challenge C: COVID dataset

The dataset and challenge statement for this track are being finalised and will be published here soon. Register your interest to be notified.

---

## Timeline

*Provisional; exact dates will be announced.*

| When | Milestone |
|---|---|
| January 2027 | Registration opens |
| February 2027 | Datasets and starter kits released to registered teams |
| February 2027 | Registration closes |
| **March 2027** | **NeuroHack kick-off at CTU, Prague (streamed for online teams)** |
| March 2027 | Leaderboards open |
| March 2027 | Final submissions and team presentations |
| After the event | Auditing of top submissions |
| After auditing | **Winners announced: one per track** |

---

## How to take part

1. **Register** as a team or on your own via the website, and choose your challenge track.
2. **Get the data.** Registered teams receive data access instructions and a starter notebook for their track.
3. **Set up.** Bring a laptop with Python. Recommended: MNE-Python, NumPy, SciPy, scikit-learn, and PyTorch or TensorFlow for deep learning.
4. **Build and submit.** Train your models and submit predictions, with a link to your code.
5. **Present.** Give a short talk on your method and findings, on site or online.

**On site:** work at CTU in Prague with mentors in the room.
**Online:** join the briefings remotely and submit the same way. Online teams are eligible for the same prizes.

---

## Rules

- Each team competes in **one** challenge track.
- Individuals may change teams before the leaderboards open.
- Use only the data provided for your track, unless the track brief says otherwise.
- **Validate fairly.** Split data by participant (or by player pair in Challenge A), never by trial or epoch. Any leakage between training and test data is disqualifying.
- Submit the full code needed to reproduce your results.
- Respect each dataset's licence and cite the original papers.

---

## Evaluation and auditing

Each track is scored with the metrics given in its task table. A score alone does not decide the winner: before any prize is awarded, the top submissions on each track are **audited**.

1. **Code submitted:** top teams share their full code and environment.
2. **Results re-run:** organisers re-run the pipeline and check it reproduces the submitted results.
3. **Leakage check:** splits, preprocessing and features are reviewed for any use of test labels or test participants.
4. **Winners confirmed:** audited teams are confirmed and announced.

A team that fails the audit is replaced by the next team in the ranking. Clear, honest and reproducible methods are valued as much as the score.

---

## Prizes

There are **three prizes**, one for the winning team of each challenge track:

| Prize | Track |
|---|---|
| 🏆 Challenge A prize | Rock, Paper, Scissors |
| 🏆 Challenge B prize | PD-EEG: Parkinson's disease |
| 🏆 Challenge C prize | COVID dataset |

Prize details will be announced with registration.

---

## Sponsors

NeuroHack 2027 is supported by the OP JAK programme (Operational Programme Jan Amos Komenský, co-funded by the European Union). We are looking for more partners who share our commitment to open neuroscience.

Interested in sponsoring? Contact **abdulfol@cvut.cz**.

---

## FAQ

**Do I need EEG experience?**
No. Each track has a starter notebook and a baseline. Teams that mix neuroscience, signal processing and machine-learning skills tend to do best.

**Can I take part online?**
Yes. Online teams work on the same data, submit to the same leaderboards and are eligible for the same prizes.

**Can I switch challenges during the event?**
Each team submits to one track so leaderboards stay fair. Individuals can change teams before the leaderboards open.

**How are submissions scored?**
With the metrics listed for each track, followed by an audit of the top submissions.

**Who owns the code we write?**
You do. We encourage teams to publish their code under an open licence, in the spirit of the open datasets the challenges are built on.

---

## Datasets and citation

If you use these datasets, during NeuroHack or afterwards, please cite the original work:

**Challenge A**
> Moerel, D., Grootswagers, T., Chin, J. L. L., Ciardo, F., Nijhuis, P., Quek, G. L., Smit, S., & Varlet, M. (2025). Neural decoding of competitive decision-making in Rock–Paper–Scissors. *Social Cognitive and Affective Neuroscience, 20*(1), nsaf101. https://doi.org/10.1093/scan/nsaf101

**Challenge B**
> *Electroencephalography-Based Clustering Reveals Robust Neurophysiological Subtypes in Parkinson's Disease.*
> *Attention-Guided Rest–Walk EEG Modeling for Parkinson's Disease Classification Using CNN Features and Transformer Encoding.*

**Challenge C**
> To be announced.

---

## Organisers and contact

NeuroHack 2027 is hosted by the **AiD Group (Analysis and Interpretation of Biomedical Data)**
Department of Cybernetics · Faculty of Electrical Engineering
**Czech Technical University in Prague** (České vysoké učení technické v Praze)

**Venue:** CTU Charles Square campus, Karlovo náměstí 13, 121 35 Prague 2, Czech Republic

### Organising committee

| Name | Role | Affiliation | Contact |
|---|---|---|---|
| Assoc. Prof. Daniel Novák, Ph.D. | Team lead | Head of the AiD Group, Department of Cybernetics, FEE CTU | xnovakd1@fel.cvut.cz |
| Folasewa Abdulsalam | Project manager | PhD researcher, Marie Skłodowska-Curie doctoral fellow, AiD Group, FEE CTU | abdulfol@cvut.cz |

The scientific committee and jury, challenge leaders and mentors will be announced on the website.

### Funding

NeuroHack 2027 is supported by a project of the Operational Programme Jan Amos Komenský (OP JAK), co-funded by the European Union. We welcome additional sponsors: contact **abdulfol@cvut.cz**.

**Contact:** abdulfol@cvut.cz
