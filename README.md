# Personal homepage

An English-first personal website for work, publications, experience, and a blog. Built with Astro and ready for GitHub Pages.

## Preview locally

Use Node.js 24 and run these commands from the project folder.

```sh
npm ci
npm run dev
```

Astro prints the local address in the terminal. Run `npm run build` to generate the static site in `dist/`.

## Replace the sample content

| Content | Location |
| --- | --- |
| Name, academic biography, research, and contact links | `src/data/profile.ts` |
| Publications and experience | `src/data/profile.ts` |
| Projects | `src/content/projects/` |
| Blog posts | `src/content/blog/` |

- The sample entries illustrate the expected fields. To add a portrait or CV, put the file in `public/` and set the corresponding field in `src/data/profile.ts` to a path like `/portrait.jpg` or `/cv.pdf`.
- The homepage displays a section and its navigation link as soon as that section has at least one real entry. When replacing a sample with your own content, remove its `sample: true` flag.
- Set `featured: true` on a project or publication to include it in the homepage selection. Keep dates in `'YYYY-MM-DD'` format and use descriptive filenames such as `reading-index.md` for stable page URLs.
- Use UTF-8 for content files. The navigation is English, and Markdown and text fields accept Chinese directly. For a Chinese-language project or post, add `lang: zh-Hans` or `lang: zh-Hant` to the frontmatter. For a passage within an English article, use `<p lang="zh-Hans">中文内容</p>` if that passage needs its own language tag. See `writing-in-two-languages.md` for examples.
- Write inline LaTeX between single dollar signs ($...$). For a display equation, put double dollar signs ($$) on separate lines around the formula. MathJax renders math as SVG at build time. The sample post demonstrates inline notation, equation alignment, matrix notation, and a numbered equation.

## Publish on GitHub Pages

1. Create a public repository named `<username>.github.io` for a personal-site address. Push the project files, including `.github/` and `package-lock.json`, to the `main` branch.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Run **Deploy to GitHub Pages** from the **Actions** tab if the first push did not trigger it. Later pushes to `main` rebuild the site automatically.

For an ordinary repository such as `<username>/portfolio`, the configuration adds `/portfolio/` to internal paths during the build. To use a custom domain, configure the domain in GitHub Pages, then add the repository Actions variable `SITE_URL` with the full origin, such as `https://example.com`. If the custom-domain site uses a subpath, also set the `SITE_BASE` Actions variable to that path, such as `/portfolio`.

[Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)
