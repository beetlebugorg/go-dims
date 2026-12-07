# Website

[Flight Manual](https://beetlebug.org/flight-manual/) builds this website from `site.fm` at the top of the repository. The pages are in `docs/`. The order of the menu is in `site.fm`.

From the top of the repository:

```sh
flight-manual serve              # a local server that builds again on each change
flight-manual build -strict _site
```

The workflow `docs-pr.yml` builds the site for each pull request, and `docs-deploy.yml` deploys it to GitHub Pages from `main`.
