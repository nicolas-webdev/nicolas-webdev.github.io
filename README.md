# nicolas-webdev.github.io

The landing page of Nicolas Ishihara (石原ニコラス), at
<https://nicolas-webdev.github.io/> in English and
<https://nicolas-webdev.github.io/ja/> in Japanese.

## Change something

Every word on both pages is in [`_data/profile.yml`](_data/profile.yml). Open
it on GitHub, press the pencil, edit, and commit to `main`. The site updates in
about a minute, and the date at the bottom of the page with it.

- **New job.** Move the old one into `journey`, then change `job` at the top.
  The first screen, the last step of the journey, the search description and the
  structured data follow, on both pages.
- **New result or talk.** Add it to its year under `journey`, or add a year. Put
  the page that confirms it in `source`.
- **Japanese line breaks.** In `ja` texts, `|` marks where a line may break.
  Words in `{ }` stay on one line. Neither is ever shown.

If an edit breaks the file, GitHub emails you and the last good version stays
online.

## Where things are

| | |
|---|---|
| `_data/profile.yml` | all the text and links |
| `_layouts/home.html` | the page, for both languages |
| `_includes/site.css`, `site.js` | how it looks and what it does |
| `_includes/portrait.txt` | the portrait, one line per row |
| `404.html` | the page for a wrong address |
| `assets/img/share-*.png` | the picture shown when the link is shared |

## Fonts

The fonts in `assets/fonts` hold only the characters the site uses. A character
typed later still shows: it comes from Google Fonts until the files are cut
again.

## Preview

GitHub gives this site no preview of a branch: what lands on `main` is live. To
see a change first, run this in the repo and open <http://localhost:4000>.

```bash
docker run --rm -p 127.0.0.1:4000:4000 -v "$PWD":/site -w /site ruby:3.3 \
  sh -c "gem install --no-document jekyll:3.10.0 webrick && jekyll serve --host 0.0.0.0 --destination /tmp/site"
```
