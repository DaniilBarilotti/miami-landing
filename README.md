# Bose landing page

A responsive landing page for Bose speakers and headphones, built from a given design with HTML and SCSS.

**[Live demo](https://daniilbarilotti.github.io/miami-landing/)** · [Portfolio](https://daniilbarilotti.github.io/Portfolio/)

A practice project from the Mate Academy course, not connected with the Bose brand. The repository name comes from the original starter template.

## What is inside

- Three layouts (phone, tablet from 744 px, desktop from 1024 px) on a CSS Grid with its own column classes.
- BEM class names; SCSS split by block, with shared mixins and variables.
- A full-screen menu that opens with a `#menu` link and `:target`. Escape closes it, and while it is closed the keyboard and screen readers skip it.
- WebP images and a locally served font (Inter, SIL Open Font License), so the page asks no other server for anything.
- Reduced motion is respected.

The contact form checks its fields but has no backend: after sending it says that nothing was sent.

## Run locally

```bash
git clone https://github.com/DaniilBarilotti/miami-landing.git
cd miami-landing
npm install
npm start
```

`npm run build` creates the production build in `dist`.
