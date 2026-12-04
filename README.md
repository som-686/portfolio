# Som Chakravarty · Portfolio

Personal portfolio for [Som Chakravarty](https://www.linkedin.com/in/somchakravarty/). Two ways in:

1. **Explore**: a single front page built for hiring managers (About, The Path, Impact, six section "stories", a featured case study, Skills with proof, Testimonials, Writing, Contact). Each story opens into a full section page.
2. **Ask Som**: an AI search bar and a floating "island" chat. Answers stream in, cite their sources, and the page navigates to and highlights the cited content. Visitors can also paste a job description to get a fit summary with evidence and one honest gap.

## How it fits together

- `src/content/portfolio.js` is the **single source of truth**. The UI renders it and the AI reads it. Every item has a stable `id`.
- `api/ask.js` sends the whole content file to the model with strict grounding rules. The model answers in plain text with inline `[item-id]` citations.
- The browser parses those markers (`src/lib/answers.js`), drops any id that doesn't exist, and navigates to `#/<section>/<item>`.
- If the AI is unreachable or rate-limited, a local keyword search still points visitors to the most relevant items.

To add or edit content, change `portfolio.js` only. A new section is a new entry in `categories`; give it an `image` (in `public/`) or an `art` illustration (`growth`, `study`, `compass`).

## Stack

Vite · React 19 · Tailwind v4 (tokens and styles in `src/index.css`) · lucide-react · Vercel Functions · OpenAI API (Ollama Cloud as fallback).

Design: white dotted-paper background; Ink (`#1B2A4A`) for interaction, Terracotta (`#C5705D`) for attention; Inter Tight for display, Instrument Serif italic for accents, Inter for text; WCAG AA text contrast.

Sections with `hidden: true` in `portfolio.js` (Testimonials, Contact) are routable and citable by the AI but are not shown as stories. Front-page Impact, Featured case and Path data live in the `impact`, `featuredCase` and `path` exports. Set `profile.resume` to a public PDF path to turn on the résumé download.

## Development

```bash
npm install
npm run dev
```

`npm run dev` also serves `/api/ask` through a Vite middleware, so no Vercel CLI is needed. Set the environment variables below in your shell or a `.env.local` file first.

## Environment variables

| Name | Required | Default |
|---|---|---|
| `OPENAI_API_KEY` | yes (for OpenAI) | none |
| `OPENAI_MODEL` | no | `gpt-5.4-mini` |
| `OPENAI_REASONING_EFFORT` | no | `low` (GPT-5 family only) |
| `AI_PROVIDER` | no | `openai` if `OPENAI_API_KEY` is set, otherwise `ollama` |
| `OLLAMA_API_KEY` | for the Ollama fallback | none |
| `OLLAMA_MODEL` | no | `deepseek-v4.1-flash` |

To roll back to Ollama without a code change, set `AI_PROVIDER=ollama`.

In Vercel: Project → Settings → Environment Variables. Never commit the key.

## Deploy

Push to GitHub and import the repo in Vercel. Vite and the `api/` folder are detected automatically.
