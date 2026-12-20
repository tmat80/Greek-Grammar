# Wallace syntax trainer

A static study app for New Testament Greek syntax, following the categories in Daniel B. Wallace, *The Basics of New Testament Syntax*, with passage exercises that follow the lessons of Wallace & Edwards, *A Workbook for New Testament Syntax*.

## Modes

- **Learn**: every category, with its definition, a key for spotting it, and Greek examples.
- **Passages**: the workbook's 20 lessons, with 92 passages and 595 questions. Classify each numbered word by tapping: its case/tense/mood, its usage, and the word it relates to in the text. Use Learning mode to check each answer as you go, or Test mode to score the whole passage at the end.
- **Practice**: drills or flashcards on single verses, with instant feedback.
- **Test**: a timed, mixed test across chapters, scored by chapter.
- **Progress**: mastery per chapter, your weakest categories and your test history. Progress is saved in your own browser.

## Host on GitHub Pages

1. Create a repository and upload the contents of this folder, so that `index.html` sits at the top level.
2. In the repository go to **Settings → Pages**, set the source to "Deploy from a branch", and pick the `main` branch with the `/ (root)` folder.
3. After a minute the site appears at `https://<your-user>.github.io/<repo>/`.

Netlify works too: drag the folder onto https://app.netlify.com/drop. There is no build step.

## Editing the content

- `data/01-…07-*.js`: the categories from *Basics*. Each one is a `C('section', {...})` call:
  - `n` name, `a` other names, `c:1` must-know, `ab:1` often abused
  - `d` definition, `k` key
  - `x` examples: `[reference, Greek, highlighted words, English, note]`
- `data/wb/Lnn.js`: the passage lessons, generated from a simpler text format. Ask for the source files if you want to edit those by hand.

The lesson text files are in `source/lessons/`. To rebuild `data/wb/` after editing them, run `python3 source/build_lessons.py` (this needs Python 3 and Node.js). Each line is one question:

```
q 6 | 1:6 ἄνθρωπος | case Nom | use nom:Subject | rel Ἐγένετο | pts 1 1 1 | note …
```
