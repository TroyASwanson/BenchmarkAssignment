# Adlai College Benchmark Project (LIS 708)

A static website for the four-week Benchmark project. It is plain HTML, CSS, and a little JavaScript, so it runs on GitHub Pages with no build step.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home page: the scenario, research questions, modules, key terms |
| `module-1/` | Module 1 pages 1.1 to 1.7 |
| `module-2/` | Module 2 pages 2.1 to 2.5, with the line graphs |
| `module-3/` | Module 3 pages 3.1 to 3.3, including the full focus group report |
| `going-deeper.html` | Optional, ungraded methods page |
| `assets/site.css`, `assets/site.js` | Shared look and behavior |
| `assets/charts.js` | Draws each line graph from the table under it |
| `data/benchmark-2019-2024.csv` | Adlai and peer figures, 2019 to 2024 (2025 is left out because Module 1 asks students to look it up), in one place |
| `downloads/` | Student copies of the worksheets (no rubrics) |

Module 4 is not built yet; their menu items show as "coming soon."

## Put it on GitHub Pages

1. Create a repository and upload everything in this folder (keep the folders).
2. In the repository, go to **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

GitHub Pages sites on personal accounts are public. Rubrics, answer keys, and grades stay in Canvas. The site links to the ACRL Benchmark login instructions in a Google Doc rather than posting the login itself, so check that doc's sharing settings.

## Link the Submit buttons to Canvas

Open `assets/site.js` and paste each module's Canvas assignment address into `CANVAS_ASSIGNMENTS`. Until a link is pasted, the page shows a plain "submit it in Canvas" line instead of a button.

## Embed a page in Canvas

Make one Canvas page per site page. In the Canvas page editor, switch to the HTML view and paste:

```html
<iframe src="https://<your-username>.github.io/<repository-name>/module-1/collection.html?embed=1"
        title="Module 1: Collection" width="100%" height="3200"
        style="border:0" allowfullscreen></iframe>
```

Always end the address with `?embed=1`. It hides the site's menu, sidebar, and Previous / Next buttons so students use Canvas's own Next button, which opens each Canvas page at the top. (Without it, clicking the site's own Next inside the frame changes only the frame, so Canvas stays scrolled down.) In embed view, any link to another site page, such as Module 4's links back to earlier data, opens in a new tab. Each page also asks Canvas to fit the frame to its height; that works in browsers but may not in the Canvas Student app, so the `height` value is a fallback. Test one page in your course first and adjust the height if needed.

## Editing

Edit the text directly in the HTML files. Each Module 2 graph is drawn from the table under it, so to update a year's numbers, change them in that table: the first row is Adlai, the second the peer group. Each page has the same layout: menu, module sidebar, page content, then Previous / Next.
