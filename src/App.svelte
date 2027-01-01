<script>
  const { catalog } = $props();

  const base = import.meta.env.BASE_URL;

  const asset = (path) => `${base}${String(path).replace(/^\//, "")}`;

  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );

  const host = (url) => new URL(url).hostname.replace(/^www\./, "");

  const byName = (a, b) => a.name.localeCompare(b.name);

  const matchQuery = (item, query) =>
    `${item.name || ""} ${item.description || ""} ${item.tags.join(" ")}`
      .toLowerCase()
      .includes(query);

  // --- icons ---

  const svg = (viewBox, d, extra = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${extra} aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;

  const icons = {
    star: svg(
      "0 0 36 36",
      "M34 16.78a2.22 2.22 0 0 0-1.29-4l-9-.34a.23.23 0 0 1-.2-.15l-3.11-8.4a2.22 2.22 0 0 0-4.17 0l-3.1 8.43a.23.23 0 0 1-.2.15l-9 .34a2.22 2.22 0 0 0-1.29 4l7.06 5.55a.23.23 0 0 1 .08.24l-2.43 8.61a2.22 2.22 0 0 0 3.38 2.45l7.46-5a.22.22 0 0 1 .25 0l7.46 5a2.2 2.2 0 0 0 2.55 0a2.2 2.2 0 0 0 .83-2.4l-2.45-8.64a.22.22 0 0 1 .08-.24Z",
      ' width="1em" height="1em"',
    ),
    sun: svg(
      "0 0 24 24",
      "M12 18a6 6 0 1 1 0-12a6 6 0 0 1 0 12m0-16a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1m0 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1M4.22 4.22a1 1 0 0 1 1.42 0l.7.7a1 1 0 1 1-1.41 1.42l-.71-.71a1 1 0 0 1 0-1.41m14.14 14.14a1 1 0 0 1 1.42 0l.7.7a1 1 0 0 1-1.41 1.42l-.71-.71a1 1 0 0 1 0-1.41M1 12a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1m18 0a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1M4.22 19.78a1 1 0 0 1 0-1.42l.7-.7a1 1 0 1 1 1.42 1.41l-.71.71a1 1 0 0 1-1.41 0m14.14-14.14a1 1 0 0 1 0-1.42l.7-.7a1 1 0 0 1 1.42 1.41l-.71.71a1 1 0 0 1-1.41 0",
    ),
    moon: svg(
      "0 0 24 24",
      "M12.1 22a9.9 9.9 0 0 1-9.9-9.9A9.9 9.9 0 0 1 12.5 2a.75.75 0 0 1 .66 1.1A8.1 8.1 0 0 0 20.9 14.7a.75.75 0 0 1-.05.88A9.86 9.86 0 0 1 12.1 22",
    ),
    github: svg(
      "0 0 16 16",
      "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",
    ),
    mark: svg(
      "0 0 64 64",
      "M4 52c0 2 2 4 4 4h12c2 0 4-2 4-4V40h12c2 0 4-2 4-4V28h12c2 0 4-2 4-4V12c0-2-2-4-4-4H44c-2 0-4 2-4 4v8H28c-2 0-4 2-4 4v8H12c-2 0-4 2-4 4z",
    ),
  };

  // --- state ---

  const initTheme = () => localStorage.theme || "";
  const initFavs = () => JSON.parse(localStorage.favorites || "[]");

  let query = $state("");
  let tag = $state("");
  let theme = $state(initTheme());
  let favorites = $state(initFavs());

  const prefersDark = () => matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedTheme = () => theme || (prefersDark() ? "dark" : "light");

  $effect(() => {
    document.documentElement.dataset.theme = resolvedTheme() === "dark" ? "dark" : "light";
  });

  $effect(() => {
    localStorage.theme = theme;
  });

  $effect(() => {
    localStorage.favorites = JSON.stringify(favorites);
  });

  // --- derived ---

  const q = $derived(query.toLowerCase());
  const tags = $derived([...new Set(catalog.flatMap(({ tags }) => tags))].sort());

  const visible = $derived(catalog.filter((item) => matchQuery(item, q)));

  const favItems = $derived(visible.filter(({ id }) => favorites.includes(id)).sort(byName));

  const restItems = $derived(
    visible
      .filter(
        ({ id }) =>
          !favorites.includes(id) && (!tag || catalog.find((i) => i.id === id).tags.includes(tag)),
      )
      .sort(byName),
  );

  const dark = $derived(resolvedTheme() === "dark");

  // --- nav drag-scroll ---

  let navEl = $state(null);

  const drag = { x: 0, left: 0, moved: false };

  const syncMask = () => {
    if (!navEl) return;
    const max = navEl.scrollWidth - navEl.clientWidth;
    navEl.dataset.edge =
      [navEl.scrollLeft > 4 ? "start" : "", navEl.scrollLeft < max - 4 ? "end" : ""]
        .filter(Boolean)
        .join(" ") || "none";
  };

  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    drag.x = e.clientX;
    drag.left = navEl.scrollLeft;
    drag.moved = false;
  };

  const onPointerMove = (e) => {
    if (e.pointerType === "touch" || !e.buttons) return;
    const delta = e.clientX - drag.x;
    if (Math.abs(delta) <= 8) return;
    if (!drag.moved) {
      drag.moved = true;
      navEl.setPointerCapture(e.pointerId);
    }
    navEl.scrollLeft = drag.left - delta;
  };

  const onPointerUp = (e) => {
    if (e.pointerType === "touch") return;
    if (navEl.hasPointerCapture(e.pointerId)) navEl.releasePointerCapture(e.pointerId);
  };

  // --- handlers ---

  const toggleFav = (id) => {
    favorites = favorites.includes(id) ? favorites.filter((x) => x !== id) : [...favorites, id];
  };

  const toggleTheme = () => {
    theme = resolvedTheme() === "dark" ? "light" : "dark";
  };
</script>

{#snippet card(item)}
  <article
    class={["card", favorites.includes(item.id) && "favorited"]}
    data-url={escape(item.url)}
    data-id={escape(item.id)}
  >
    <button
      type="button"
      class="fav"
      aria-pressed={favorites.includes(item.id)}
      aria-label={favorites.includes(item.id) ? "Remove from favorites" : "Add to favorites"}
      onclick={() => toggleFav(item.id)}
    >
      {@html icons.star}
    </button>
    <a
      class="preview"
      href={escape(item.url)}
      target="_blank"
      rel="noreferrer"
      aria-label={escape(item.name || host(item.url))}
    >
      {#if item.screenshot}
        <img src={asset(item.screenshot)} alt="" loading="lazy" />
      {:else}
        <span>Open site</span>
      {/if}
      <span class="host" aria-hidden="true">{escape(host(item.url))}</span>
    </a>
    <section>
      <header>
        {#if item.icon}
          <img src={escape(item.icon)} alt="" onerror={(e) => e.target.remove()} />
        {/if}
        <h2>{escape(item.name || host(item.url))}</h2>
      </header>
      {#if item.description}
        <p>{escape(item.description)}</p>
      {/if}
      <footer>
        {#each item.tags as t}
          <button
            type="button"
            onclick={(e) => {
              e.stopPropagation();
              tag = t;
            }}
          >
            {t}
          </button>
        {/each}
      </footer>
    </section>
  </article>
{/snippet}

<main>
  <div class="toolbar">
    <a
      class="github"
      href="https://github.com/metaory/awesome-llm-leaderboards"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub repository"
    >
      {@html icons.github}
    </a>
    <button
      class="theme"
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onclick={toggleTheme}
    >
      {@html dark ? icons.sun : icons.moon}
    </button>
  </div>

  <header class="masthead">
    <a class="brand" href={base}>
      <span class="mark">{@html icons.mark}</span>
      Awesome LLM Leaderboards
    </a>
    <p>Browse leaderboards, model collections, and comparison tools in one place.</p>
    <label>
      <span class="sr-only">Search sources</span>
      <input
        type="search"
        placeholder="Search leaderboards and collections"
        oninput={(e) => (query = e.target.value)}
      />
    </label>
  </header>

  {#if favItems.length}
    <section class="favs" aria-label="Favorites">
      <h2>{@html icons.star} Favorites</h2>
      <div class="grid">
        {#each favItems as item (item.id)}
          {@render card(item)}
        {/each}
      </div>
    </section>
  {/if}

  <nav
    aria-label="Filter sources"
    bind:this={navEl}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
  >
    <button
      class={["active", !tag]}
      type="button"
      onclick={() => {
        tag = "";
        navEl.scrollLeft ? (navEl.scrollLeft = 0) : 0;
      }}
    >
      all
    </button>
    {#each tags as t}
      <button
        class={["active", tag === t]}
        type="button"
        onclick={() => {
          tag = t;
          navEl.scrollLeft ? navEl.scrollLeft : 0;
        }}
      >
        {t}
      </button>
    {/each}
  </nav>

  <div class="results">
    <section class="grid">
      {#each restItems as item (item.id)}
        {@render card(item)}
      {/each}
      {#if !restItems.length && !favItems.length}
        <p class="empty">No matches. Clear search or pick another category.</p>
      {/if}
    </section>
  </div>

  <p class="site-foot">
    Want to contribute?
    <a
      href="https://github.com/metaory/awesome-llm-leaderboards#contribute-a-source"
      target="_blank"
      rel="noreferrer"
    >
      Add a source
    </a>
  </p>
</main>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Outfit:wght@600;700&display=swap");

  .toolbar {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding-block: 1rem;
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;

    .theme,
    .github {
      box-sizing: border-box;
      width: 2.75rem;
      height: 2.75rem;
      display: grid;
      place-items: center;
      line-height: 0;
      color: var(--ink);
      background: none;
      border: none;
      border-radius: 1rem;
      backdrop-filter: blur(var(--blur));
      transition:
        background 0.2s,
        color 0.2s;
      text-decoration: none;

      &:hover,
      &:focus-visible {
        background: var(--accent);
        color: white;
        outline: none;
      }

      :global(svg) {
        width: 1.45rem;
        height: 1.45rem;
        display: block;
      }
    }
  }

  .masthead {
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;
    padding: 1rem 0 1.5rem;
    display: grid;
    gap: 1rem;

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.25em;
      max-width: 18ch;
      color: var(--ink);
      font:
        700 clamp(1.85rem, 5.5vw, 3.4rem) / 1.05 Outfit,
        sans-serif;
      letter-spacing: -0.04em;
      text-decoration: none;
      text-wrap: balance;

      .mark {
        width: 0.85em;
        height: 0.85em;
        flex: none;
        line-height: 0;

        :global(svg) {
          display: block;
          width: 100%;
          height: 100%;
        }
      }
    }

    p {
      max-width: 42ch;
      font-size: 1.05rem;
      line-height: 1.55;
      margin: 0;
      color: var(--muted);
    }

    label {
      margin-top: 0.5rem;
    }

    input {
      width: min(100%, 38rem);
      color: var(--ink);
      background: hsl(0deg 0% 10% / 25%);
      border: 4px solid var(--glass-border);
      border-radius: 16px;
      padding: 1rem 1.25rem;
      outline-offset: -20px;
      backdrop-filter: blur(var(--blur));
      box-shadow: 0 8px 24px color-mix(in oklab, black 6%, transparent);
      transition: border-color 0.2s;

      &:focus-visible {
        outline: 4px solid var(--glow);
        outline-offset: 4px;
      }

      &::placeholder {
        color: var(--muted);
      }

      &:hover,
      &:focus {
        border-color: var(--accent);
      }
    }
  }

  nav {
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;
    position: sticky;
    top: -10px;
    z-index: 30;
    display: flex;
    flex-wrap: nowrap;
    gap: 0.5rem;
    padding: 8px 12px 0.85rem;
    border-radius: 18px;
    margin-block: 0.25rem 1rem;
    overflow-x: auto;
    scrollbar-width: none;
    cursor: grab;
    background: transparent;
    backdrop-filter: blur(var(--blur));
    &:active {
      cursor: grabbing;
    }

    &::-webkit-scrollbar {
      display: none;
    }

    &:global([data-edge="none"]) {
      mask-image: none;
    }

    &:global([data-edge="start"]) {
      mask-image: linear-gradient(90deg, #000, #000 calc(100% - var(--edge)), transparent);
    }

    &:global([data-edge="end"]) {
      mask-image: linear-gradient(90deg, transparent, #000 var(--edge), #000);
    }

    button {
      flex: 0 0 auto;
      color: var(--ink);
      background: color-mix(in oklab, var(--chip) 45%, transparent);
      backdrop-filter: blur(var(--blur));
      border: 2px solid var(--glass-border);
      border-radius: 16px;
      text-transform: capitalize;
      padding: 0.5rem 0.9rem;
      transition:
        background 0.2s,
        border-color 0.2s,
        color 0.2s;
      /* override active for nav buttons to pass click detection */
      user-select: none;
    }

    button:hover,
    button:focus-visible {
      color: white;
      background: var(--accent);
      border-color: var(--accent);
      outline: none;
    }

    .active {
      color: white;
      font-weight: bold;
      margin-top: 10px;
      background: #fffffff;
      backdrop-filter: blur(var(--blur));
      border-color: color-mix(in oklab, var(--accent) 55%, var(--glass-border));
    }
  }

  .favs {
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;
    display: grid;
    gap: 0.85rem;
    padding: 1rem;
    margin-block: 0.25rem 1rem;
    border-radius: 1.5rem;
    background: color-mix(in oklab, var(--accent) 10%, var(--glass));
    border: 2px solid color-mix(in oklab, var(--accent) 40%, var(--glass-border));
    box-shadow: 0 12px 36px color-mix(in oklab, var(--accent) 18%, transparent);

    h2 {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font:
        700 1.05rem Outfit,
        sans-serif;
      color: var(--glow);
      letter-spacing: 0.02em;

      :global(svg) {
        font-size: 1.1rem;
        flex: none;
      }
    }

    .grid {
      padding-bottom: 0;
    }
  }

  .results {
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;
    padding-bottom: 1.5rem;
  }

  .site-foot {
    width: min(1180px, calc(100% - 2rem));
    margin-inline: auto;
    padding-block: 1.5rem 2.5rem;
    color: var(--muted);
    font-size: 0.85rem;
    text-align: center;

    a {
      color: var(--accent);
      text-underline-offset: 0.2em;

      &:hover {
        color: var(--ink);
      }
    }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
    gap: 1rem;
  }

  .card {
    position: relative;
    padding: 0.75rem;
    background: lch(30 130 300 / 0.12);
    border-radius: 1.25rem;
    border: 4px solid var(--glass-border);
    overflow: clip;
    backdrop-filter: blur(var(--blur));
    box-shadow: 0 10px 30px color-mix(in oklab, black 8%, transparent);
    user-select: none;
    cursor: pointer;
    -webkit-user-drag: none;
    transition:
      transform 0.2s,
      border-color 0.2s,
      background 0.2s;

    &:hover,
    &:focus-within {
      transform: translateY(-4px);
      border-color: color-mix(in oklab, var(--accent) 55%, var(--glass-border));
      background: color-mix(in oklab, var(--accent) 10%, var(--glass));

      .host {
        font-size: 1rem;
        opacity: 1;
        transform: translateY(0);
      }
    }

    &.favorited {
      border-color: color-mix(in oklab, var(--accent) 70%, var(--glass-border));
      background: color-mix(in oklab, var(--accent) 12%, var(--glass));
      box-shadow: 0 12px 32px color-mix(in oklab, var(--accent) 22%, transparent);
    }

    .fav {
      position: absolute;
      top: 0.85rem;
      right: 0.85rem;
      z-index: 2;
      width: 2.25rem;
      height: 2.25rem;
      display: grid;
      place-items: center;
      color: var(--accent);
      background: transparent;
      backdrop-filter: blur(4px);
      border: 2px solid transparent;
      border-radius: 999px;
      font-size: 1.24rem;
      line-height: 0;
      box-shadow: 0 6px 18px color-mix(in oklab, black 14%, transparent);
      transition:
        background 0.2s,
        transform 0.15s;

      :global(svg) {
        display: block;
        transition: transform 0.2s ease;
      }

      &:hover,
      &:focus-visible {
        background: var(--accent);
        outline: none;
        transform: scale(1.12);

        :global(svg) {
          transform: rotate(-12deg) scale(1.08);
        }
      }

      &[aria-pressed="true"] {
        color: black;
        background: var(--accent);
      }
    }

    .preview {
      position: relative;
      height: 15rem;
      display: grid;
      place-items: center;
      color: var(--ink);
      background: var(--accent-soft);
      font:
        600 1rem Outfit,
        sans-serif;
      text-decoration: none;
      overflow: clip;
      border-radius: 0.85rem;
      -webkit-user-drag: none;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        -webkit-user-drag: none;
        pointer-events: none;
      }
    }

    .host {
      position: absolute;
      inset-inline: 0.75rem;
      bottom: 0.75rem;
      z-index: 1;
      width: max-content;
      max-width: calc(100% - 1.5rem);
      padding: 0.35rem 0.65rem;
      border-radius: 999px;
      color: var(--ink);
      background: var(--glass);
      border: 2px solid var(--glass-border);
      backdrop-filter: blur(var(--blur));
      font:
        500 0.72rem Manrope,
        sans-serif;
      opacity: 0;
      transform: translateY(0.35rem);
      transition:
        opacity 0.2s,
        transform 0.2s;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      pointer-events: none;
    }

    section {
      padding: 0.85rem 0.25rem 0.25rem;
    }

    header {
      display: flex;
      align-items: center;
      gap: 0.65rem;

      img {
        width: 1.5rem;
        height: 1.5rem;
        object-fit: contain;
      }

      h2 {
        margin: 0;
        font:
          700 1.25rem Outfit,
          sans-serif;
      }
    }

    p {
      min-height: 3.8em;
      line-height: 1.45;
      font-size: 0.82rem;
      color: var(--muted);
    }

    footer {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;

      button {
        color: var(--ink);
        border: 2px solid var(--glass-border);
        background: color-mix(in oklab, var(--tag) 55%, transparent);
        backdrop-filter: blur(var(--blur));
        border-radius: 999px;
        padding: 0.25rem 0.55rem;
        font-size: 0.68rem;
        transition:
          background 0.2s,
          border-color 0.2s,
          color 0.2s;
      }

      button:hover,
      button:focus-visible {
        color: white;
        background: var(--accent);
        border-color: var(--accent);
        outline: none;
      }
    }
  }

  .empty {
    grid-column: 1 / -1;
    color: var(--muted);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
</style>
