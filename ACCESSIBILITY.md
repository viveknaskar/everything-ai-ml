# Accessibility

Everything AI/ML should be usable by everyone, including people who use a
screen reader, a keyboard, zoom or high-contrast settings.

## What the website does

- **Contrast:** every text colour meets WCAG 2.1 AA (at least 4.5:1) in both the
  dark and light themes. Automated tests in `website/tests/` check this on every change.
- **Light and dark:** the site follows your system's light or dark setting.
- **Reduced motion:** animations are switched off when your system asks for reduced motion.
- **Screen readers:** decorative icons are hidden from screen readers, links that
  open a new tab say so, and progress checkboxes on the learning paths have labels.
- **Text alternatives:** images in this repository, such as the architecture diagram, have alt text.

## Known limitations

- The site hasn't had a full audit with assistive technology yet.
- The linked resources are other people's sites and videos. Their accessibility
  is up to their owners.

## Reporting a barrier

If something on the site is hard or impossible to use, please
[open an issue](https://github.com/viveknaskar/everything-ai-ml/issues/new?template=report-problem.yml)
and choose **Website bug**. Say what you were trying to do, what got in the way,
and which browser, device and assistive technology you use.
