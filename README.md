# VPL Robotics website

**Venture. Prototype. Launch.** A free VEX IQ robotics club for elementary school kids, run by high school students.

**Live site: https://vplrobotics.org**

A static site (plain HTML, CSS and JavaScript) with no build step. It's hosted on Vercel, and the domain is registered at Spaceship (an A record for `@` and a CNAME for `www` point to Vercel).

## Pages
| File | What it is |
|---|---|
| `index.html` | Homepage |
| `signin.html` | Sign-in page with the preview quiz |
| `learn.html` | Learning platform: 5 lessons, 7 resource tabs each |
| `skill-check.html` | Skill check: V5 parts, tools and shop safety |

## Editing lesson content
All lesson text lives in **`js/lessons.js`**: teaching cards, flashcards, matching pairs, quizzes, study guides, cram guides and drill sentences. Edit the text there and every tab updates.

- In each quiz question, the **first** answer is the correct one. Answers are shuffled on screen.
- Keep lessons free of drivetrain content.

## Other files
- `styles.css`: colors, fonts and layout for the whole site
- `learn.css`: extra styles for the sign-in page, platform and skill check
- `js/quiz.js`: the shared quiz component
- `js/learn.js`: the platform's tabs (flashcards, matching, drill and so on)
- `logo/`: the logo in several sizes
- `og-image.png`: the preview image shown when the link is shared

## Preview locally
Open `index.html` in a browser.

## Publish changes
From this folder, run:

```
npx vercel deploy --prod --yes
```

`.vercelignore` lists the files that stay off the live site.
