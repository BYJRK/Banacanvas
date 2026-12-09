# Banacanvas 🍌

[English](./README.md) | 中文

![Banacanvas 图标](./public/apple-touch-icon.png)

基于 Google Gemini Image（即 Nano Banana）的 AI 图像生成的网页应用。支持文生图、图生图编辑、多 API 提供商、中英双语界面、暗色模式、生成历史记录和实时费用估算。

## 功能特性

- **多提供商支持** — Google Gemini 直连 API、OpenRouter、Vercel AI Gateway
- **模型完整列表与价格对比** — 全页浏览所有服务商支持的全部模型，直观查看发布时间、支持分辨率与比例、单张预估价格，并支持一键选用
- **文生图** — 描述你想要的画面，AI 为你生成
- **图生图编辑** — 上传最多 16 张参考图，引导生成/编辑（上限取决于模型）
- **流式生成** — 实时反馈生成进度
- **灵活配置** — 宽高比、图片尺寸（512 到 8K，取决于模型和提供商）、思考级别、Google 搜索增强、人物生成控制
- **Token 计数与费用估算** — 实时显示输入/输出/思考 Token 数、耗时及预估美元费用
- **批量生成** — 一次最多并行生成 9 张图片
- **生成历史** — 自动保存至浏览器 IndexedDB（无条数上限），点击即可恢复之前的生成结果
- **中英双语 UI** — 根据浏览器语言自动检测
- **暗色模式** — 跟随系统 / 浅色 / 深色
- **快捷键** — <kbd>Ctrl</kbd>+<kbd>Enter</kbd> 生成
- **拖拽排序** — 拖动调整参考图顺序

## 支持的提供商与模型

三个提供商均提供下列 Gemini 模型。OpenRouter 还在模型选择器中提供 Meta、xAI、字节跳动和 Sourceful 的模型。

OpenRouter 和 Vercel AI Gateway 还支持微软 **MAI-Image-2.6**（`microsoft/mai-image-2.6`）与 **MAI-Image-2.6 Flash**（`microsoft/mai-image-2.6-flash`）。两款均支持文生图、最多 5 张参考图编辑、7 种固定宽高比及自动比例，并可开启 Bing 网络搜索增强。Vercel 提供 1K / 1.5K 像素预算预设（总像素最多 1536²）；OpenRouter 当前仅开放宽高比控制。标准版每百万 Token 的文本输入 / 图像输入 / 图像输出费用为 $5 / $8 / $38；Flash 为 $1.75 / $2.50 / $19。生成前按标准版约 $0.04/张、Flash 约 $0.02/张估算；Vercel 的 1.5K 预估翻倍为 $0.08/张和 $0.04/张，合计再乘以批量数量；生成后按返回的账单或 Token 用量展示费用。详见[调研与接口说明](./docs/mai-image-2.6.md)（核实于 2026-10-15）。

**MAI-Image-2.7**（`microsoft/mai-image-2.7`）与 **MAI-Image-2.7 Flash**（`microsoft/mai-image-2.7-flash`）同样可通过 OpenRouter 和 Vercel AI Gateway 使用，能力与 2.6 相同，另将输出上限提升至 2048×2048 并支持透明背景。Vercel 提供 1K / 1.5K / 2K 像素预算预设和透明背景选项；OpenRouter 当前仅开放宽高比控制，且未提供透明背景参数。每百万 Token 费用：标准版文本输入 / 图像输入 / 图像输出 $5 / $8 / $34，Flash 为 $1.75 / $2.50 / $10。预估费用按所选尺寸每 1024 像素 1 个输出 Token 计算（fal.ai 标明 1024×1024 输出为 1,024 个图像 Token；忽略提示词和参考图）：标准版 1K / 1.5K / 2K 约 $0.035 / $0.078 / $0.139 每张，Flash 约 $0.010 / $0.023 / $0.041；OpenRouter 按 1024×1024 参考尺寸估算。来源：fal.ai（[标准版](https://fal.ai/models/microsoft/mai-image-2.7/text-to-image)、[Flash](https://fal.ai/models/microsoft/mai-image-2.7/flash/text-to-image)）、[微软 Foundry 价格（$34.80 / $10.24 每千张 1024×1024）](https://techjacksolutions.com/ai-tools/microsoft-ai/mai-image-2-7-pricing-and-api/)、[OpenRouter](https://openrouter.ai/microsoft/mai-image-2.7)、[Vercel](https://vercel.com/changelog/mai-image-2-7-and-mai-image-2-7-flash-now-available-on-ai-gateway)（核实于 2026-11-23）。

| 模型 | 内部名称 | 分辨率 | 定价（每 1M Token） |
|---|---|---|---|
| **Nano Banana 3** | `gemini-nano-banana-3` | 1K–8K（Gemini 直连）；1K–4K（OpenRouter 和 Vercel AI Gateway） | $1.50 输入 · $7.50 文本输出 · $30 图像输出 |
| **Nano Banana 2.1** | `gemini-nano-banana-2.1` | 1K – 4K | $1.50 输入 · $7.50 文本输出 · $30 图像输出 |
| **Nano Banana 2** | `gemini-3.1-flash-image` | 512 – 4K | $0.50 输入 · $3.00 文本输出 · $60 图像输出 |
| **Nano Banana Pro** | `gemini-3-pro-image` | 1K – 4K | $2.00 输入 · $12.00 文本输出 · $120 图像输出 |
| **Nano Banana 2 Lite** | `gemini-3.1-flash-lite-image` | 仅 1K | $0.25 输入 · $1.50 文本输出 · $30 图像输出 |

**Nano Banana 3** 支持文生图和参考图编辑。Gemini 直连和 Vercel AI Gateway 支持透明背景。OpenRouter 和 Vercel 使用模型 ID `google/gemini-nano-banana-3`。参见 [Gemini](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3)、[OpenRouter](https://openrouter.ai/google/gemini-nano-banana-3)和 [Vercel](https://vercel.com/changelog/gemini-nano-banana-3-now-available-on-ai-gateway)。

Nano Banana 2 Lite（据 Nano Banana 官方推文）最快 4 秒即可出图，是最快、最便宜的选项——代价是固定 1K 输出，且不支持 Google 搜索增强。

OpenRouter 还支持 **Meta: Muse Image**（`meta/muse-image`），可用于智能体图像生成、参考图编辑、多参考图合成和精准文字渲染。价格为 $0.01/张，输出尺寸由模型自动选择。

OpenRouter 还通过 Image API 提供 **Qwen Image 2.1 Pro**（`qwen/qwen-image-2.1-pro`）与 **Qwen Image 2.1 Turbo**（`qwen/qwen-image-2.1-turbo`）。两款均支持生成与编辑、1K / 2K 输出、13 种宽高比、种子控制，以及最多 4 张参考图。两种分辨率的输出费用均按 Pro $0.046/张、Turbo $0.0184/张估算；生成后优先使用接口返回的实际账单。来源：[Pro](https://openrouter.ai/qwen/qwen-image-2.1-pro)、[Turbo](https://openrouter.ai/qwen/qwen-image-2.1-turbo)（核实于 2026-10-22）。

| 提供商 | 说明 |
|---|---|
| **Gemini** | 直连 Google Gemini API。完整功能支持，包括思考级别、Google 搜索和人物生成设置。 |
| **OpenRouter** | 通过 [OpenRouter](https://openrouter.ai) 中转。适合统一管理 API 密钥。 |
| **Vercel AI Gateway** | 通过 Vercel AI 基础设施中转，优化传输。 |

OpenRouter（`meta/muse-image`）和 Vercel AI Gateway（`meta/muse-image-1.0`）均已支持 **Muse Image**，每张 $0.01，支持文生图及最多 4 张参考图编辑，不支持尺寸和宽高比控制。来源：[OpenRouter](https://openrouter.ai/meta/muse-image)、[Vercel](https://vercel.com/ai-gateway/models/muse-image-1.0)（核实于 2026-11-27）。

OpenRouter 和 Vercel AI Gateway 均已支持 **Recraft V4.1 Flash V2**（`recraft/recraft-v4.1-flash-v2`），适合高速文生图与文字渲染（约 1K 输出，每张 $0.007）。OpenRouter 支持 11 种固定宽高比（`1:1`、`2:1`、`1:2`、`3:2`、`2:3`、`4:3`、`3:4`、`5:4`、`4:5`、`16:9`、`9:16`）与 `auto`；在 Vercel AI Gateway 上宽高比参数无效，需在提示词中指定。仅支持文生图（不支持参考图输入）；界面暂未开放 `rgb_colors` 与 `background_rgb_color` 透传参数。来源：[OpenRouter](https://openrouter.ai/recraft/recraft-v4.1-flash-v2)、[Vercel](https://vercel.com/ai-gateway/models/recraft-v4.1-flash-v2)（核实于 2026-11-27）。

Vercel AI Gateway 已支持 **MiniMax H3 Image** 标准版（`minimax/minimax-h3-image`；OpenRouter 目前因上游仅支持 BYOK 暂已隐藏），提供 1K / 2K / 4K 输出及 1:3～3:1 范围内的固定宽高比。文生图单张参考总费用分别为 $0.02179 / $0.02333 / $0.06879，包含提示词增强，不含限时折扣。实际费用随 Token 用量变化。Vercel 使用明确像素尺寸，并关闭自动重试。来源：[MiniMax 价格](https://platform.minimax.io/docs/pricing/overview)、[OpenRouter](https://openrouter.ai/minimax/minimax-h3-image)、[Vercel](https://vercel.com/ai-gateway/models/minimax-h3-image)（核实于 2026-11-11）。

OpenRouter 和 Vercel AI Gateway 均支持 **GPT Image 2.5 Flare 与 Sunburst**。Flare 偏速度，Sunburst 偏精准编辑；两款均支持最多 16 张参考图、六档质量和透明背景。每百万 Token 的文本输入 / 图像输入 / 图像输出费用为 $5 / $8 / $30。Vercel 提供像素尺寸预设，OpenRouter 当前仅开放比例控制。详见[参数、价格与接入说明](./docs/gpt-image-2.5.md)。

OpenRouter 和 Vercel AI Gateway 还支持 **GPT Image 2.6 Flare 与 Sunburst**。Flare 偏快速迭代，Sunburst 偏精细生成与多轮编辑的一致性。两款均支持生成与编辑、最多 16 张参考图、六档质量、透明背景和宽高比控制。Vercel 提供 1K / 2K / 4K 像素预算预设，OpenRouter 当前仅开放比例控制。每百万 Token 的文本输入 / 图像输入 / 图像输出费用为 $5 / $8 / $30；输出费用估算已考虑 2.6 在低、中质量下不同的 Token 用量。OpenRouter 当前尚未开放 SVG、动画 GIF 和标注引导编辑。来源：[OpenRouter Flare](https://openrouter.ai/openai/gpt-image-2.6-flare)、[OpenRouter Sunburst](https://openrouter.ai/openai/gpt-image-2.6-sunburst)、[Vercel Flare](https://vercel.com/ai-gateway/models/gpt-image-2.6-flare)、[Vercel Sunburst](https://vercel.com/ai-gateway/models/gpt-image-2.6-sunburst)、[输出费用计算器](https://developers.openai.com/api/docs/guides/image-generation#calculating-costs)（核实于 2026-11-05）。

## 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) 18+

### 安装

```bash
npm install
```

### 开发

```bash
npm run dev
```

在 `http://localhost:5173` 启动，支持热更新。

### 生产构建

```bash
npm run build    # 类型检查 (vue-tsc) + Vite 生产构建 → dist/
npm run preview  # 本地预览生产构建
npm test         # 单元测试（Vitest，API 调用全部 mock，不会发送真实请求）
```

## 使用方法

### API 密钥（BYOK）

自带密钥。点击页面顶部的 **⚙** 图标，输入你要使用的提供商密钥。密钥仅存储在浏览器本地，不会发送到任何第三方服务器。

| 提供商 | 获取密钥 |
|---|---|
| Gemini | [Google AI Studio](https://aistudio.google.com/apikey) |
| OpenRouter | [OpenRouter Keys](https://openrouter.ai/keys) |
| Vercel AI | [Vercel Dashboard](https://vercel.com) |

### 生成图片

1. 选择 **提供商** 和 **模型**
2. 输入描述你想要的图片的提示词
3. *（可选）* 上传参考图进行图生图编辑
4. 调整设置 — 宽高比、图片尺寸、思考级别等
5. 点击 **生成**（或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>）
6. 查看结果，下载或全屏查看

### 配置选项

| 选项 | 可选值 | 备注 |
|---|---|---|
| 宽高比 | 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, ... | Flash 额外支持 1:4, 1:8, 4:1, 8:1；Lite 仅支持 10 种标准比例 |
| 图片尺寸 | 512, 1K, 2K, 4K, 8K | 仅 Gemini 直连的 Nano Banana 3 支持 8K；Lite 仅支持 1K |
| 思考级别 | Minimal, High | 仅 Gemini 提供商；影响推理深度和费用 |
| Google 搜索 | 开 / 关 | 仅 Gemini 提供商；启用网络搜索增强生成 |
| 人物生成 | 全部允许 / 仅成人 / 禁止 | 仅 Gemini 提供商 |

## 技术栈

| 依赖 | 用途 |
|---|---|
| [Vue 3](https://vuejs.org/) | UI 框架（Composition API，`<script setup>` SFC） |
| [TypeScript](https://www.typescriptlang.org/) 5.9 | 严格类型检查 |
| [Vite](https://vite.dev/) 8 | 开发服务器与构建工具 |
| [Tailwind CSS](https://tailwindcss.com/) v4 | 原子化 CSS，支持 `dark:` 变体 |
| [Pinia](https://pinia.vuejs.org/) | 状态管理（API 密钥、历史记录） |
| [Headless UI](https://headlessui.com/) | 无样式可访问 UI 组件 |
| [@google/genai](https://www.npmjs.com/package/@google/genai) | Google Gemini SDK，流式生成 |
