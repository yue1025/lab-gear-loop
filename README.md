# Untitled Lab (working name)

Demo website for a high school English project: a simulated startup that builds custom lab gear for student experiments, lends it out, and reuses it after it is returned (circular economy).

- Static site: plain HTML, CSS and JavaScript. No build step.
- Requests are simulated and stored in the visitor's browser (`localStorage`).
- Brand name, experiments and gear are defined in `assets/js/data.js`.

Run locally:

```sh
python3 -m http.server 8737
```
