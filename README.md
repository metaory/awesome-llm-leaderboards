<div align="center">
  <h1>Awesome LLM Leaderboards</h1>
  <p><b>Find where to compare LLMs, not which model to pick.</b></p>
  <p>A directory of LLM leaderboards, pricing tables, and comparison tools.</p>
  <p><a href="https://metaory.github.io/awesome-llm-leaderboards/">metaory.github.io/awesome-llm-leaderboards</a></p>
</div>

## Why

Rankings, price sheets: dozens of sites
Search "best coding model", "Claude vs GPT price": scattered bookmarks, tabs, ...

This indexes those sources in one place: where to compare, not which model

## Contribute a source

Know a leaderboard, pricing table, comparison tool that belongs here? Add it

Index places to compare models; not individual models, vendor landing pages
Prefer the deep link (leaderboard, pricing table, explorer)

Add one entry to [`collection.json`](collection.json):

```json
{
  "id": "short-slug",
  "url": "https://example.com/",
  "tags": ["leaderboard"]
}
```

One site, one entry. Unique `id`, `url`. Tags from: `benchmarks`, `calculator`, `catalog`, `coding`, `comparison`, `leaderboard`, `pricing`

Name, description, icon: inferred on collect. Override when page metadata is wrong, missing. Optional `wait` (ms): slow pages finish before screenshot

Open a PR. CI: metadata, screenshots, Sources list
Locally: `npm run collect` then `npm run readme`

## How it works

[`collection.json`](collection.json) in git: source of truth
CI on schedule, on push: refresh metadata, screenshots; regenerate README Sources; build, publish to GitHub Pages

<!-- BEGIN LIST -->

## Sources

- [Agent Duel](https://agentduel.com/leaderboard) - Coding-model Elo from developers' blind votes on their own repos: two hidden models take the same prompt, and the developer picks the better result before the names show. With 95% intervals and cost and time per task.
- [AI Compare API Calculator](https://www.aicompare.ninja/en/api-calculator) - Estimate monthly LLM API costs from token usage and compare models using published OpenRouter prices. Free, no signup.
- [AI Data Hub](https://www.aidatahub.io/data/llm-pricing) - Compare LLM API input and output token prices, context windows, and capabilities across major AI models in 2026.
- [AI Model API Directory | GetLLMs](https://getllms.org/ai-model-api-directory) - Compare AI model APIs by modality, provider, pricing, context window, output limits, reasoning support, tool calling, and open-weights status.
- [AI Model Comparison](https://aimodelcomparison.net/benchmarks) - Independent LLM benchmark guide and verified API pricing comparison covering MMLU-Pro, GPQA, SWE-bench, and LMArena alongside a monthly workload, prompt-cache, and 50% batch cost simulator with JSON/CSV exports.
- [AIHOT Model Leaderboard](https://aihot.news/leaderboard) - Chinese-language model rankings compare published benchmark results across reasoning, coding and other tasks.
- [airbench](https://airbench.ai/leaderboard) - AI agents as people actually run them, model plus harness (Claude Code, Codex, opencode, Hermes...), hosted or local, scored pass or fail on real tasks: vision, email, online shopping, math and code. Each run records quantization, GPU and harness.
- [aisubhub.top](https://aisubhub.top/en/rankings/)
- [AIVerso AI API Price Index](https://aiverso.net/compare/ai-api-price-index) - API prices of 30+ leading LLMs per 1M tokens in one sortable table, with blended price, context window and Artificial Analysis Index. A cost calculator ranks the models by monthly cost for your token counts; dated price changes, free CSV, no signup.
- [aivs.tv](https://aivs.tv/vs/) - Side-by-side AI model matchups built from posts on X where both models got the same prompt, with outputs shown as video and reported cost and time.
- [Arena](https://arena.ai/leaderboard/code/webdev)
- [Artificial Analysis](https://artificialanalysis.ai/) - Comparison and analysis of AI models and API hosting providers. Independent benchmarks across key performance metrics including quality, price, time per task & latency.
- [BenchLM](https://benchlm.ai/) - Compare 1122 AI models across 886 benchmarks, with 232 ranked scores, source evidence, API pricing, context windows, runtime, and head-to-head pages.
- [Best at What](https://pinpoint-ai-47c.pages.dev/compare/) - 37 current AI models: pull your budget and the amount of work and see which gives the best result for the money.
- [CloudQuell](https://cloud.cloudquell.com/llm/?status=ga) - Compare API pricing for 84 LLMs from 8 providers (Anthropic, OpenAI, Google, xAI and more): input, output, cached and batch rates per 1M tokens.
- [Comparity](https://comparity.ai/leaderboard.html)
- [Compute Comparison](https://computecomparison.com/compare-two-llm-providers) - Compare any two LLM API providers side-by-side on input/output token pricing, latency, throughput, and context window. Covers OpenAI, Anthropic, Google, Groq, and 14+ more.
- [DropRouter LLM API Cost Calculator](https://droprouter.com/llm-cost-calculator) - Compare what the same input and output token workload would cost across text models at current DropRouter rates. Assumes uncached requests.
- [EmproIT](https://emproit.com/tools/llm-cost-calculator/) - Compare AI API costs across OpenAI, Anthropic, Google, Mistral. Daily, monthly, annual projections. Free, no signup.
- [European LLM Price Index](https://standardcompute.com/european-llm-price-index) - Input and output prices per million tokens for 20 frontier and open models on each provider that lists them, with European endpoints marked and the cheapest European option where one exists. Dated snapshot with a JSON download.
- [Formguide](https://formguide.dev/) - Plots LLMs by benchmark score against price or speed and lists the ones no cheaper or faster model beats, with OpenRouter IDs. Also covers image, embedding and decision models. Updated every four hours, with a free API.
- [GeekInData AI](https://ai.geekindata.com/ai-api-pricing) - API token prices plus consumer plan prices and usage limits for ChatGPT, Claude, Gemini and Grok side by side. Every figure links to the vendor's own page with the date it was last checked; the data is CC BY 4.0.
- [Inferbase model catalog](https://inferbase.ai/models) - Catalog of open-weight and frontier models, filterable by creator, modality, context window, parameter count, license and serving status, with benchmark scores by suite and a side-by-side compare of up to four models.
- [Kunavo LLM Cost Calculator](https://kunavo.com/tools/llm-cost-calculator) - Compare monthly GPT and Claude API costs at a fixed workload. Shows estimates at Kunavo rates alongside provider list prices.
- [LeadsCalc](https://www.leadscalc.com/calculators/ai/api-cost-estimator) - Calculate and compare API costs and benchmarks for OpenAI, Anthropic, Google Gemini, and DeepSeek for free. Estimate token usage, vision processing, and batch discounts instantly.
- [LightCube AI API Cost Calculator](https://lightcubedata.com/tools/ai-api-cost-calculator/?utm_source=github&utm_medium=awesome_list&utm_campaign=leadgen1125) - Estimate monthly LLM API cost from your request volume and token counts across OpenAI, Claude and Gemini, with prompt caching and batch discounts. Free, runs in the browser.
- [livebench.ai](https://livebench.ai/) - LiveBench 2.0 - a challenging, contamination-free long-horizon AI benchmark. Models do real work (decks, research reports, bug fixes, apps that run for hours) and we grade what they hand back.
- [LLM Cost Hub](https://llmcosthub.com/pricing/) - Compare live LLM API token pricing, 3:1 blended cost, cached-input discounts, context windows, and free tiers across 150+ models from OpenAI, Anthropic Claude, Google Gemini, DeepSeek, and OpenRouter.
- [LLM Price Hub](https://llmcost.tech/) - Calculate what 116 LLM APIs cost for your tokens and requests per day. Prices from 12 providers' official pricing pages, each with source link and check date.
- [LLM Registry](https://llm-registry.com/) - Compare input and output prices, estimate your monthly token bill and check model features and limits.
- [LLM Stats](https://llm-stats.com/leaderboards/best-ai-for-coding) - Compare AI models by the coding benchmark index, with version-specific results, pricing, context and separate historical arena comparisons.
- [LLM Versus API Cost Calculator](https://llmversus.vercel.app/tools/api-cost-calculator/)
- [llm.ing](https://llm.ing/) - LLM benchmarks, prices, and comparisons - aggregated from public sources with per-score provenance.
- [LLMCompare](https://llmcompare.dev/browse) - Browse and compare pricing for all LLM models. Sort by price, context window, speed, and more.
- [llmeconomics.app](https://llmeconomics.app/leaderboard)
- [LLMversus](https://llmversus.com/llm/pricing)
- [mddb](https://mddb.cc/vs) - Same prompt, different models: the pages, games, SVGs and 3D scenes they built, open side by side and running in the browser. Each result names the coding agent, reasoning level and quantization. No scores or rankings.
- [MeetNewAI LLM API Pricing](https://meetnewai.com/models/pricing) - Official API list prices per 1M tokens for 44 models across 12 providers, with cheapest-by-developer highlights and an open CC BY 4.0 + MIT-attributed pricing and free-API-credits dataset at github.com/meetnewai/data.
- [ModelBenchmark](https://modelbenchmark.io/) - Independent ranking of 202 AI models from 16 public benchmarks, plus prices, context windows, and release dates for 2,406 models.
- [modelgrep](https://modelgrep.com/) - Find the best AI model for your use case: 300+ LLMs ranked by benchmarks, live speed, latency and price. Filter by cost, licence, context or capability - updated hourly.
- [Models Rank](https://modelsrank.org/en/) - Minimal AI model leaderboard that answers three questions: which model is smartest, fastest and cheapest. Aggregates public third-party benchmarks (Artificial Analysis, Arena), updated weekly. Open source.
- [OpenCode Data](https://opencode.ai/data/) - As of January 1, 2027, DeepSeek V4.1 Flash led OpenCode usage over the past 7 days with 269T tokens, followed by Muse Ember 1.1 (16T) and Hy4.1 flash (15T).
- [OpenRouter](https://openrouter.ai/models) - Compare 800+ LLMs from OpenAI, Anthropic, Google, Meta and more - pricing, context length, and benchmarks side by side, all through one API.
- [Pelican Benchmark](https://pelicanbenchmark.com/comparisons) - Community gallery comparing how different language models draw a pelican riding a bicycle, with static SVG and animated HTML outputs, prompts, and settings. Side-by-side examples; no scores or rankings.
- [pricepertoken.com](https://pricepertoken.com/)
- [RankLLMs](https://rankllms.com/) - Independent blog covering AI models and large language models: head-to-head comparisons, stealth model opinions, reviews, and release news.
- [Spicy Lab](https://spicyapi.app) - Independent comparison and benchmark site ranking NSFW AI image, video, and chat models with side-by-side test runs and published methodology (not a generator).
- [Tech Meridian](https://techmeridian.news/models/api-price-ranking) - Find cheaper alternatives to your model. Filter by capabilities and compare verified text API costs for 1,000 calls.
- [The Aggregate](https://theaggregate.ai/models) - Every tracked model on one rating scale fitted across thousands of public benchmarks, with uncertainty and benchmark coverage shown for each.
- [TheRouter Production Benchmarks](https://therouter.ai/benchmarks/) - Compare observed success rates, time to first token, and output throughput across models on TheRouter production traffic, with sample-size ranges and a public JSON snapshot.
- [TokenCost](https://tokencost.app/pricing) - Input and output prices per 1M tokens for 186 LLM APIs from 30 providers, in one sortable table with benchmark scores. Cheapest: Qwen3.7 Flash at $0.03 / $0.13.
- [Top AI Hubs](https://topaihubs.com/llm-leaderboard) - Compare AI model intelligence, pricing, speed, context windows and benchmark scores using the stored Artificial Analysis snapshot.
- [TrustHawk](https://trusthawk.ai/compare) - Compare the companies behind ChatGPT, Claude, Gemini, Grok and other models on safety, transparency, privacy and security. Covers 150+ AI companies, each score linked to its public source.
- [Vakati](https://www.vakati-tech.ai/compare) - Head-to-head comparisons of the top language models: LiveBench scores across seven categories, input and output pricing, context windows, and the measured cost of a point of capability. Updated every 15 minutes.
- [Vellum](https://www.vellum.ai/best-llm-for-coding) - Guidance and evaluations for choosing coding models.
- [Vercel AI Gateway](https://vercel.com/ai-gateway/models) - Compare capabilities, pricing, and performance across leading AI providers.
- [VSModels](https://vsmodels.app/#comparisons) - Source-linked editorial model comparisons with browser cost calculators. Published benchmark conditions and third-party examples are distinguished from illustrative previews.
- [WhatLLM](https://whatllm.org/explore) - Explore how AI model capability, token price and speed relate. Inspect exact model variants and providers, switch to the data table, and compare your shortlist.
- [Word Spies AI Arena](https://wordspies.com/arena) - LLMs play a team word-association game against each other; every clue graded and every guess judged. Ratings per model, replays, and the 376-game dataset on Hugging Face.
- [榜单跟踪 (LLM Rank)](https://rank.seqandchem.com/) - Chinese-language aggregator that shows 23 public leaderboards side by side without computing its own combined ranking: overall rankings (Arena, Artificial Analysis, LiveBench, Epoch AI), coding and agent boards (Arena WebDev, Arena Agent, Terminal-Bench), image generation and editing, video generation, and open-weights boards. Synced daily at 12:00 Shanghai time, with per-model pages and a weekly column.

<!-- END LIST -->

## License

[MIT](LICENSE)
