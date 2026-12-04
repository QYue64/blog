<script setup lang="ts">
import { directorySites, searchDirectory } from '../../utils/site-directory'

const query = ref('')
const sites = computed(() => searchDirectory(query.value))
</script>

<template>
  <section
    class="directory"
    aria-labelledby="directory-title"
  >
    <header class="directory__hero">
      <span class="directory__kicker specimen-mono">QYUE // SYSTEM INDEX</span>
      <h1 id="directory-title">
        站点导航<span aria-hidden="true">。</span>
      </h1>
      <p>把常用的系统和工具放在一起，点开就到。</p>
    </header>

    <div class="directory__toolbar">
      <label class="directory__search">
        <span class="sr-only">搜索站点</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
        >
          <circle
            cx="10.5"
            cy="10.5"
            r="5.5"
          />
          <path d="m15 15 5 5" />
        </svg>
        <input
          v-model="query"
          type="search"
          placeholder="搜索名称、域名或分类"
          autocomplete="off"
        >
      </label>
      <p
        class="directory__count specimen-mono"
        role="status"
      >
        {{ sites.length }} / {{ directorySites.length }} 个站点
      </p>
    </div>

    <ul
      v-if="sites.length"
      class="directory__grid"
      aria-label="系统与工具"
    >
      <li
        v-for="site in sites"
        :key="site.href"
      >
        <a
          class="directory__card"
          :href="site.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="directory__meta">
            <span class="directory__number specimen-mono">/ {{ site.number }}</span>
            <span class="directory__category">{{ site.category }}</span>
          </span>
          <span class="directory__name">{{ site.name }}</span>
          <span class="directory__domain">{{ site.hostname }}</span>
          <span
            class="directory__arrow"
            aria-hidden="true"
          >↗</span>
          <span class="sr-only">（在新标签页打开）</span>
        </a>
      </li>
    </ul>
    <p
      v-else
      class="directory__empty"
    >
      没有匹配的站点，试试其他名称、域名或分类。
    </p>
  </section>
</template>

<style scoped>
.directory {
  padding: clamp(2rem, 4vw, 4rem) 0 clamp(3rem, 6vw, 6rem);
}

.directory__hero {
  padding: clamp(1.5rem, 4vw, 3.5rem);
  border: 1px solid var(--specimen-ink);
  border-left: .5rem solid var(--specimen-violet);
  background: var(--specimen-violet-soft);
}

.directory__kicker,
.directory__count,
.directory__number,
.directory__domain {
  color: var(--specimen-muted);
  font-size: .8rem;
}

.directory__hero h1 {
  margin: .65rem 0;
  font-size: clamp(2.3rem, 6vw, 5.25rem);
  font-weight: 850;
  letter-spacing: -.065em;
  line-height: 1.08;
}

.directory__hero h1 span {
  color: var(--specimen-violet);
}

.directory__hero p {
  margin: 0;
}

.directory__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .65rem 1rem;
  margin: 1.75rem 0 1rem;
}

.directory__search {
  display: flex;
  width: min(100%, 26rem);
  align-items: center;
  gap: .65rem;
  padding-inline: .8rem;
  border: 1px solid var(--specimen-line);
  background: var(--specimen-white);
}

.directory__search:focus-within {
  outline: 2px solid var(--specimen-violet);
  outline-offset: 2px;
}

.directory__search svg {
  width: 1.25rem;
  flex: 0 0 1.25rem;
}

.directory__search input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-size: 1rem;
}

.directory__count {
  margin: 0;
}

.directory__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  gap: .85rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.directory__card {
  position: relative;
  display: grid;
  min-height: 9.5rem;
  height: 100%;
  align-content: start;
  gap: .4rem;
  padding: 1rem 2.5rem 1rem 1rem;
  border: 1px solid var(--specimen-line);
  background: var(--specimen-white);
  text-decoration: none;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.directory__card:hover,
.directory__card:focus-visible {
  border-color: var(--specimen-violet);
  background: var(--specimen-violet-soft);
}

.directory__meta {
  display: flex;
  align-items: baseline;
  gap: .55rem;
  margin-bottom: .65rem;
}

.directory__category {
  padding: .1rem .45rem;
  background: var(--specimen-coral-soft);
  font-size: .74rem;
}

.directory__name {
  font-size: 1.55rem;
  font-weight: 800;
  line-height: 1.17;
}

.directory__domain {
  font-family: var(--specimen-mono);
  overflow-wrap: anywhere;
}

.directory__arrow {
  position: absolute;
  top: .8rem;
  right: .95rem;
  color: var(--specimen-violet);
  font-size: 1.35rem;
}

.directory__empty {
  padding: 1.25rem;
  border: 1px dashed var(--specimen-line);
}
</style>
