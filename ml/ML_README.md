# SIDQ machine-learning module (Weka: Random Forest + kNN)

SIDQ classifies the **text of a message** as scam-like or not with two Weka models:
Random Forest (200 trees) and k-Nearest-Neighbour (IBk, k = 5, distance weighted).
Both read the same features: word 1-2-grams with TF-IDF, after a normaliser (`Clean.java`) that
turns links into tokens (`urltoken`, `tldxyz`, `manyhyphens`), numbers into `num`, and normalises Arabic letters.
The report shows both probabilities, flags disagreement, and quotes the model's cross-validated quality.

## One-time setup (Windows)
1. **Install a JDK (17 or newer)**, for example Eclipse Temurin from adoptium.net. Tick "Add to PATH" / "Set JAVA_HOME".
   Close and reopen VS Code, then check `javac -version` in the terminal.
2. **Get weka.jar** and save it as `ml\weka.jar`. Either install Weka from ml.cms.waikato.ac.nz/weka and copy `weka.jar`
   from its install folder, or download the stable 3.8.x jar from Maven Central (group `nz.ac.waikato.cms.weka`, artifact `weka-stable`).
3. **Get a labelled dataset** and save it as `ml\data\messages.csv`. Format: one message per line, `label,text`
   (labels: `ham`/`legit` and `spam`/`scam`/`smishing`/`phishing`), or tab-separated like the UCI file. Good starting points:
   - UCI **SMS Spam Collection** (about 5,600 English SMS)
   - public **smishing / phishing SMS** datasets on Kaggle or Mendeley Data
   - for Arabic/UAE messages there is no big standard set: collect real examples (with permission, personal data removed) and label them.
   Check each dataset's licence. `data\seed_messages.csv` (40 hand-written lines) exists **only to test that the pipeline runs**.
   Its metrics are meaningless; never present a model trained on it as real.

## Train (each time the data changes)
```
cd ml
train.bat
```
It compiles the code, prints accuracy / precision / recall / F1 / AUC and a confusion matrix for each model
(10-fold cross-validation), then saves `model\rf.model`, `model\knn.model`, `model\header.model` and `model\metrics.json`.
Restart `node server.js`; the startup line should say `ML (Weka): on`.

## What to tell your mentor honestly
- It detects messages that **resemble the scams in its training data**. It cannot detect "all threats".
  New scam styles, other languages/dialects and Arabizi will be missed until you add examples and retrain.
- Report **recall and precision for the scam class**, not just accuracy (scam data is imbalanced).
- Keep a **test set the models never saw** (or use the cross-validation numbers) when you quote results.
- The ML result is one signal next to the rules and live link checks; it never says "safe".
- kNN stores the whole training set and is slower and weaker on sparse text; Random Forest is usually the better of the two.
  Comparing them is a good thesis/demo point.

## Files
`src/Clean.java` normaliser · `src/SidqTrain.java` training + evaluation · `src/SidqServe.java` predictor used by the server ·
`../ml.js` Node bridge (talks to Java over stdin/stdout)
