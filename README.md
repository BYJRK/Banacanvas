# Banacanvas 🍌

English | [中文](./README.zh.md)

![Banacanvas icon](./public/apple-touch-icon.png)

A modern web UI for AI image generation powered by Google Gemini Image (aka. Nano Banana). Supports text-to-image, image editing with reference images, multiple API providers, bilingual interface, dark mode, generation history, and real-time cost estimation.

## Features

- **Multi-provider support** — Google Gemini direct API, OpenRouter, and Vercel AI Gateway
- **Model catalog & pricing overview** — Full-page browser of every supported model across all providers, with release dates, supported resolutions/aspect ratios, per-image unit prices, and one-click model selection
- **Text-to-image** — Describe what you want, get an image
- **Image editing** — Upload up to 16 reference images for guided generation/editing (limit depends on the model)
- **Streaming generation** — Real-time feedback as the image is being created
- **Configurable output** — Aspect ratio, image size (512 to 8K, depending on the model and provider), thinking level, Google Search grounding, person generation control
- **Token counting & cost estimation** — Live display of input/output/thinking tokens, elapsed time, and estimated USD cost
- **Batch generation** — Generate up to 9 images simultaneously in parallel with a single prompt
- **Generation history** — Auto-saved in browser IndexedDB (no entry limit), click to restore any previous generation
- **Bilingual UI** — English and Chinese, auto-detected from browser locale
- **Dark mode** — System / Light / Dark, follows OS preference
- **Keyboard shortcut** — <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to generate
- **Drag-to-reorder** — Rearrange reference images by dragging

## Supported Providers & Models

All three providers offer the Gemini models below. OpenRouter additionally exposes models from Meta, xAI, ByteDance, and Sourceful in the model selector.

OpenRouter and Vercel AI Gateway also support **MAI-Image-2.6** (`microsoft/mai-image-2.6`) and **MAI-Image-2.6 Flash** (`microsoft/mai-image-2.6-flash`) from Microsoft. Both generate and edit images with up to 5 references, 7 fixed aspect ratios plus auto, and optional Bing web grounding. Vercel offers 1K / 1.5K pixel-budget presets (up to 1536² total pixels); OpenRouter currently exposes aspect ratio only. Standard pricing is $5 text input / $8 image input / $38 image output per million tokens; Flash is $1.75 / $2.50 / $19. Before generation, budget estimates are approximately $0.04/image for standard and $0.02/image for Flash. Vercel 1.5K doubles these estimates to $0.08/$0.04; totals are multiplied by the batch count. Completed jobs use returned billing or token usage. See [research and API details](./docs/mai-image-2.6.md) (verified October 15, 2026).

**MAI-Image-2.7** (`microsoft/mai-image-2.7`) and **MAI-Image-2.7 Flash** (`microsoft/mai-image-2.7-flash`) are also available through OpenRouter and Vercel AI Gateway. They keep 2.6's capabilities and raise the output limit to 2048×2048 with transparent backgrounds. Vercel offers 1K / 1.5K / 2K pixel-budget presets and a transparent-background option; OpenRouter currently exposes aspect ratio only and no background parameter. Token rates are $5 text input / $8 image input / $34 image output per million tokens for standard and $1.75 / $2.50 / $10 for Flash. Estimates use 1 output token per 1024 pixels of the selected size (fal.ai documents a 1024×1024 output as 1,024 image tokens), ignoring prompt and reference images: about $0.035 / $0.078 / $0.139 per image at 1K / 1.5K / 2K for standard and $0.010 / $0.023 / $0.041 for Flash; OpenRouter uses a 1024×1024 reference. Sources: fal.ai ([standard](https://fal.ai/models/microsoft/mai-image-2.7/text-to-image), [Flash](https://fal.ai/models/microsoft/mai-image-2.7/flash/text-to-image)), [Microsoft Foundry pricing ($34.80 / $10.24 per 1,000 images at 1024×1024)](https://techjacksolutions.com/ai-tools/microsoft-ai/mai-image-2-7-pricing-and-api/), [OpenRouter](https://openrouter.ai/microsoft/mai-image-2.7), [Vercel](https://vercel.com/changelog/mai-image-2-7-and-mai-image-2-7-flash-now-available-on-ai-gateway) (verified November 23, 2026).

| Model | Internal Name | Resolution | Pricing (per 1M tokens) |
|---|---|---|---|
| **Nano Banana 3** | `gemini-nano-banana-3` | 1K–8K (Gemini direct); 1K–4K (OpenRouter and Vercel AI Gateway) | $1.50 input · $7.50 text output · $30 image output |
| **Nano Banana 2.1** | `gemini-nano-banana-2.1` | 1K – 4K | $1.50 input · $7.50 text output · $30 image output |
| **Nano Banana 2** | `gemini-3.1-flash-image` | 512 – 4K | $0.50 input · $3.00 text output · $60 image output |
| **Nano Banana Pro** | `gemini-3-pro-image` | 1K – 4K | $2.00 input · $12.00 text output · $120 image output |
| **Nano Banana 2 Lite** | `gemini-3.1-flash-lite-image` | 1K only | $0.25 input · $1.50 text output · $30 image output |

**Nano Banana 3** supports text-to-image and reference-image editing. Gemini direct and Vercel AI Gateway offer transparent backgrounds. OpenRouter and Vercel use the model ID `google/gemini-nano-banana-3`. See [Gemini](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3), [OpenRouter](https://openrouter.ai/google/gemini-nano-banana-3), and [Vercel](https://vercel.com/changelog/gemini-nano-banana-3-now-available-on-ai-gateway).

Nano Banana 2 Lite generates images in as fast as 4 seconds (per Nano Banana's official announcement), making it the fastest and cheapest option — at the cost of a fixed 1K output and no Google Search grounding.

OpenRouter also supports **Meta: Muse Image** (`meta/muse-image`) for agentic image generation, reference-image editing, multi-reference composition, and precise text rendering. It costs $0.01 per generated image; output dimensions are selected automatically by the model.

OpenRouter also offers **Qwen Image 2.1 Pro** (`qwen/qwen-image-2.1-pro`) and **Qwen Image 2.1 Turbo** (`qwen/qwen-image-2.1-turbo`) through the Image API. Both support generation and editing, 1K / 2K output, 13 aspect ratios, seed control, and up to 4 reference images. Output estimates are $0.046/image for Pro and $0.0184/image for Turbo at either resolution; completed jobs use returned billing when available. Sources: [Pro](https://openrouter.ai/qwen/qwen-image-2.1-pro), [Turbo](https://openrouter.ai/qwen/qwen-image-2.1-turbo) (verified October 22, 2026).

| Provider | Description |
|---|---|
| **Gemini** | Direct Google Gemini API. Full feature support including thinking levels, Google Search, and person generation settings. |
| **OpenRouter** | Routes requests through [OpenRouter](https://openrouter.ai). Useful for centralized API key management. |
| **Vercel AI Gateway** | Routes through Vercel's AI infrastructure with optimized delivery. |

**Muse Image** is available through OpenRouter (`meta/muse-image`) and Vercel AI Gateway (`meta/muse-image-1.0`) at $0.01 per image, supporting text-to-image and up to 4 reference images with no size or aspect-ratio controls. Sources: [OpenRouter](https://openrouter.ai/meta/muse-image), [Vercel](https://vercel.com/ai-gateway/models/muse-image-1.0) (verified November 27, 2026).

**Recraft V4.1 Flash V2** (`recraft/recraft-v4.1-flash-v2`) is available through OpenRouter and Vercel AI Gateway for fast text-to-image generation (~1K output, $0.007/image). OpenRouter supports 11 fixed aspect ratios (`1:1`, `2:1`, `1:2`, `3:2`, `2:3`, `4:3`, `3:4`, `5:4`, `4:5`, `16:9`, `9:16`) plus `auto`; on Vercel AI Gateway, the aspect ratio parameter is not effective and must be specified in the prompt. It is generation-only (no reference-image input); `rgb_colors` and `background_rgb_color` passthrough options are not currently wired in the UI. Sources: [OpenRouter](https://openrouter.ai/recraft/recraft-v4.1-flash-v2), [Vercel](https://vercel.com/ai-gateway/models/recraft-v4.1-flash-v2) (verified November 27, 2026).

**MiniMax H3 Image** (`minimax/minimax-h3-image`, standard version) is available through Vercel AI Gateway (currently hidden on OpenRouter while the upstream endpoint is BYOK-only), with 1K / 2K / 4K output and fixed aspect ratios from 1:3 to 3:1. Text-to-image reference totals are $0.02179 / $0.02333 / $0.06879 per image, including prompt enhancement and excluding temporary discounts. Actual token usage may differ. Vercel uses explicit pixel dimensions and disables automatic retries. Sources: [MiniMax pricing](https://platform.minimax.io/docs/pricing/overview), [OpenRouter](https://openrouter.ai/minimax/minimax-h3-image), [Vercel](https://vercel.com/ai-gateway/models/minimax-h3-image) (verified November 11, 2026).

**GPT Image 2.5 Flare and Sunburst** are available through OpenRouter and Vercel AI Gateway. Flare prioritizes speed; Sunburst prioritizes precise editing. Both support up to 16 reference images, six quality levels, and transparent backgrounds. Pricing is $5 text input / $8 image input / $30 image output per million tokens. Vercel offers pixel-size presets; OpenRouter currently exposes aspect ratio only. See [parameters, pricing, and integration details](./docs/gpt-image-2.5.md).

**GPT Image 2.6 Flare and Sunburst** are also available through OpenRouter and Vercel AI Gateway. Flare prioritizes fast iteration; Sunburst prioritizes detail and consistency across edits. Both support generation and editing, up to 16 reference images, six quality settings, transparent backgrounds, and aspect-ratio control. Vercel offers 1K / 2K / 4K pixel-budget presets; OpenRouter currently exposes aspect ratio only. Token rates are $5 text input / $8 image input / $30 image output per million tokens; output estimates account for 2.6's different low/medium quality token counts. SVG, animated GIF, and markup-guided edits are not currently exposed through OpenRouter. Sources: [OpenRouter Flare](https://openrouter.ai/openai/gpt-image-2.6-flare), [OpenRouter Sunburst](https://openrouter.ai/openai/gpt-image-2.6-sunburst), [Vercel Flare](https://vercel.com/ai-gateway/models/gpt-image-2.6-flare), [Vercel Sunburst](https://vercel.com/ai-gateway/models/gpt-image-2.6-sunburst), [output cost calculator](https://developers.openai.com/api/docs/guides/image-generation#calculating-costs) (verified November 5, 2026).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot reload.

### Production Build

```bash
npm run build    # Type-check (vue-tsc) + Vite production build → dist/
npm run preview  # Preview the production build locally
npm test         # Unit tests (Vitest, all API calls mocked — no real requests)
```

## Usage

### API Keys (BYOK)

Bring your own API key. Click the **⚙** icon in the header to enter keys for the providers you want to use. Keys are stored locally in your browser and never sent to any third-party server.

| Provider | Where to get a key |
|---|---|
| Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| OpenRouter | [OpenRouter Keys](https://openrouter.ai/keys) |
| Vercel AI | [Vercel Dashboard](https://vercel.com) |

### Generating Images

1. Select a **provider** and **model**
2. Type a prompt describing the image you want
3. *(Optional)* Upload reference images for image-to-image editing
4. Adjust settings — aspect ratio, image size, thinking level, etc.
5. Click **Generate** (or press <kbd>Ctrl</kbd>+<kbd>Enter</kbd>)
6. View the result, download it, or open full-screen

### Configuration Options

| Option | Values | Notes |
|---|---|---|
| Aspect Ratio | 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, ... | Flash supports additional ratios (1:4, 1:8, 4:1, 8:1); Lite is limited to the 10 standard ratios |
| Image Size | 512, 1K, 2K, 4K, 8K | 8K is available for Nano Banana 3 through Gemini direct; Lite supports 1K only |
| Thinking Level | Minimal, High | Gemini provider only; affects reasoning depth & cost |
| Google Search | On / Off | Gemini provider only; enables web-grounded generation |
| Person Generation | Allow All / Adults Only / None | Gemini provider only |

## Tech Stack

| Package | Role |
|---|---|
| [Vue 3](https://vuejs.org/) | UI framework (Composition API, `<script setup>` SFCs) |
| [TypeScript](https://www.typescriptlang.org/) 5.9 | Strict type checking |
| [Vite](https://vite.dev/) 8 | Dev server & bundler |
| [Tailwind CSS](https://tailwindcss.com/) v4 | Utility-first styling with `dark:` variant |
| [Pinia](https://pinia.vuejs.org/) | State management (API keys, history) |
| [Headless UI](https://headlessui.com/) | Accessible, unstyled UI primitives |
| [@google/genai](https://www.npmjs.com/package/@google/genai) | Google Gemini SDK for streaming generation |
