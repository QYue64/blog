<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'
import {
  allCategoryLabel,
  directoryCategories,
  directorySites,
  filterDirectory,
  getCategoryCount
} from '../../utils/site-directory'

const query = ref('')
const activeCategory = ref(allCategoryLabel)
const viewMode = ref<'grid' | 'list'>('grid')
const searchInput = ref<HTMLInputElement | null>(null)

const sites = computed(() => filterDirectory(query.value, activeCategory.value))
const totalCount = directorySites.length
const totalBadge = String(totalCount).padStart(2, '0')

const hasActiveFilter = computed(() => {
  return Boolean(query.value.trim()) || activeCategory.value !== allCategoryLabel
})

const statusLabel = computed(() => {
  const matched = String(sites.value.length).padStart(2, '0')
  return hasActiveFilter.value
    ? `MATCHED ${matched} / ${totalBadge}`
    : `${totalBadge} / ${totalBadge} ONLINE`
})

const clearFilters = () => {
  query.value = ''
  activeCategory.value = allCategoryLabel
}

const clearQuery = () => {
  query.value = ''
  searchInput.value?.focus()
}

const categoryTone = (category: string) => {
  switch (category) {
  case 'AI':
    return 'violet'
  case '监控':
    return 'coral'
  case '工具':
    return 'lime'
  default:
    return 'ice'
  }
}

onKeyStroke('/', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) { return }
  const target = event.target as HTMLElement | null
  if (target && (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  )) {
    return
  }

  event.preventDefault()
  searchInput.value?.focus()
})

onKeyStroke('Escape', (event) => {
  if (document.activeElement === searchInput.value) {
    if (query.value) {
      event.preventDefault()
      query.value = ''
    } else {
      searchInput.value?.blur()
    }
  }
})
</script>

<template>
  <section
    class="sites-page"
    aria-labelledby="directory-title"
  >
    <div class="sites-page__registry">
      <div class="sites-page__registry-heading">
        <h1
          id="directory-title"
          class="anime-section-title"
        >
          站点导航
        </h1>
        <p
          class="specimen-mono"
          role="status"
        >
          {{ statusLabel }}
        </p>
      </div>

      <div class="sites-page__deck">
        <label class="sites-search">
          <span class="sr-only">搜索站点</span>
          <svg
            class="sites-search__icon"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="m15.5 15.5 5 5m-3.8-9.55a5.75 5.75 0 1 1-11.5 0 5.75 5.75 0 0 1 11.5 0Z" />
          </svg>
          <input
            ref="searchInput"
            v-model="query"
            type="search"
            placeholder="搜索名称、域名或分类…"
            autocomplete="off"
          >
          <button
            v-if="query"
            type="button"
            class="sites-search__clear specimen-mono"
            aria-label="清空搜索"
            @click="clearQuery"
          >
            ×
          </button>
          <kbd
            v-else
            class="sites-search__kbd specimen-mono"
            aria-hidden="true"
          >/</kbd>
        </label>

        <div
          class="sites-view-toggle"
          role="group"
          aria-label="视图切换"
        >
          <button
            type="button"
            class="specimen-mono"
            :class="{ 'is-active': viewMode === 'grid' }"
            :aria-pressed="viewMode === 'grid'"
            @click="viewMode = 'grid'"
          >
            GRID
          </button>
          <button
            type="button"
            class="specimen-mono"
            :class="{ 'is-active': viewMode === 'list' }"
            :aria-pressed="viewMode === 'list'"
            @click="viewMode = 'list'"
          >
            LIST
          </button>
        </div>
      </div>

      <div
        class="sites-filters"
        role="group"
        aria-label="按分类筛选"
      >
        <button
          v-for="cat in directoryCategories"
          :key="cat"
          type="button"
          class="sites-filter-pill"
          :class="{ 'is-active': activeCategory === cat }"
          :aria-pressed="activeCategory === cat"
          @click="activeCategory = cat"
        >
          <span>{{ cat }}</span>
          <span class="sites-filter-pill__count specimen-mono">
            {{ String(getCategoryCount(cat)).padStart(2, '0') }}
          </span>
        </button>
      </div>

      <template v-if="sites.length">
        <ul
          v-if="viewMode === 'grid'"
          class="sites-grid"
          aria-label="系统与工具"
        >
          <li
            v-for="site in sites"
            :key="site.href"
          >
            <a
              class="site-card"
              :href="site.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div class="site-card__bar">
                <div class="site-card__meta specimen-mono">
                  <span class="site-card__number">{{ site.number }}</span>
                  <span
                    class="site-card__slash"
                    aria-hidden="true"
                  >/</span>
                  <span
                    class="site-card__tag"
                    :data-tone="categoryTone(site.category)"
                  >{{ site.category }}</span>
                </div>
                <div class="site-card__status specimen-mono">
                  <span>HTTPS</span>
                  <svg
                    class="site-card__ext"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </div>
              </div>

              <div class="site-card__body">
                <span
                  class="site-card__watermark specimen-mono"
                  aria-hidden="true"
                >{{ site.number }}</span>
                <strong class="site-card__name">{{ site.name }}</strong>
                <span class="site-card__host specimen-mono">
                  <i aria-hidden="true">//</i>
                  <span>{{ site.hostname }}</span>
                </span>
              </div>

              <div class="site-card__footer">
                <span class="site-card__action specimen-mono">
                  OPEN_NODE
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 32 16"
                  >
                    <path d="M1 8h28M22 1l7 7-7 7" />
                  </svg>
                </span>
                <span class="sr-only">（在新标签页打开 {{ site.name }}）</span>
              </div>
            </a>
          </li>
        </ul>

        <div
          v-else
          class="sites-list-wrap"
        >
          <div
            class="sites-list__columns specimen-mono"
            aria-hidden="true"
          >
            <span>NO.</span>
            <span>SITE</span>
            <span>DOMAIN</span>
            <span>CATEGORY</span>
            <span>OPEN</span>
          </div>

          <ul
            class="sites-list"
            aria-label="系统与工具"
          >
            <li
              v-for="site in sites"
              :key="site.href"
            >
              <a
                class="sites-list__row"
                :href="site.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="sites-list__number specimen-mono">{{ site.number }}</span>
                <span class="sites-list__name">{{ site.name }}</span>
                <span class="sites-list__domain specimen-mono">{{ site.hostname }}</span>
                <span class="sites-list__category specimen-mono">{{ site.category }}</span>
                <span
                  class="sites-list__arrow"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 32 16">
                    <path d="M1 8h28M22 1l7 7-7 7" />
                  </svg>
                </span>
                <span class="sr-only">（在新标签页打开 {{ site.name }}）</span>
              </a>
            </li>
          </ul>
        </div>
      </template>

      <div
        v-else
        class="sites-empty"
      >
        <p class="sites-empty__code specimen-mono">
          NO_MATCH // 00 NODES
        </p>
        <p class="sites-empty__text">
          没有找到匹配的站点，试试调整关键词或切换分类。
        </p>
        <button
          type="button"
          class="sites-empty__reset"
          @click="clearFilters"
        >
          重置筛选条件
        </button>
      </div>

      <div
        class="sites-page__end specimen-mono"
        aria-hidden="true"
      >
        <span>END / DIRECTORY_{{ totalBadge }}</span>
        <i />
        <span>KEEP CURIOSITY ONLINE</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sites-page {
  padding: clamp(2rem, 3.5vw, 3rem) 0 clamp(1.5rem, 3vw, 3rem);
}

.sites-page__registry-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 1.75rem;
}

.sites-page__registry-heading .anime-section-title {
  flex: 1;
}

.sites-page__registry-heading p {
  margin: 0 0 .1rem;
  color: var(--specimen-violet);
  font-size: .74rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.sites-page__deck {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: stretch;
}

.sites-search {
  display: flex;
  min-height: 3.35rem;
  align-items: center;
  gap: .75rem;
  padding-inline: 1rem;
  border: 1.5px solid var(--specimen-ink);
  background: var(--specimen-white);
  box-shadow: 5px 5px 0 var(--specimen-violet-soft);
  color: var(--specimen-muted);
  transition: box-shadow 160ms ease, transform 160ms ease;
}

.sites-search:focus-within {
  box-shadow: 5px 5px 0 var(--specimen-violet);
  transform: translate(-1px, -1px);
}

.sites-search__icon {
  width: 1.2rem;
  height: 1.2rem;
  flex: 0 0 auto;
  fill: none;
  stroke: var(--specimen-violet);
  stroke-linecap: square;
  stroke-width: 1.8;
}

.sites-search input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--specimen-ink);
  font-size: 1rem;
  font-weight: 600;
}

.sites-search input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.sites-search input::placeholder {
  color: var(--specimen-muted);
  font-weight: 450;
  opacity: 1;
}

.sites-search__kbd {
  display: inline-flex;
  min-width: 1.65rem;
  height: 1.65rem;
  align-items: center;
  justify-content: center;
  padding-inline: .35rem;
  border: 1px solid var(--specimen-line);
  background: var(--specimen-ice);
  color: var(--specimen-muted);
  font-size: .72rem;
  font-weight: 800;
}

.sites-search__clear {
  display: inline-flex;
  min-width: 2rem;
  min-height: 2rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--specimen-ink);
  background: var(--specimen-coral-soft);
  color: var(--specimen-ink);
  font-size: 1rem;
  font-weight: 800;
  line-height: 1;
}

.sites-search__clear:hover {
  background: var(--specimen-pink);
}

.sites-view-toggle {
  display: inline-flex;
  border: 1.5px solid var(--specimen-ink);
  background: var(--specimen-white);
  box-shadow: 5px 5px 0 var(--specimen-violet-soft);
}

.sites-view-toggle button {
  min-width: 4.75rem;
  min-height: 44px;
  padding-inline: 1rem;
  border: 0;
  background: transparent;
  color: var(--specimen-muted);
  font-size: .72rem;
  font-weight: 800;
  transition: background-color 140ms ease, color 140ms ease;
}

.sites-view-toggle button + button {
  border-left: 1.5px solid var(--specimen-ink);
}

.sites-view-toggle button:hover {
  background: var(--specimen-coral-soft);
  color: var(--specimen-ink);
}

.sites-view-toggle button.is-active {
  background: var(--specimen-ink);
  color: #fff;
}

.sites-filters {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem;
  margin-top: 1.25rem;
}

.sites-filter-pill {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: .65rem;
  padding: .45rem 1rem;
  border: 1.5px solid var(--specimen-ink);
  background: var(--specimen-white);
  color: var(--specimen-ink);
  font-size: .88rem;
  font-weight: 700;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 140ms ease, color 140ms ease;
}

.sites-filter-pill:hover {
  background: var(--specimen-coral-soft);
  transform: translateY(-1px);
}

.sites-filter-pill.is-active {
  background: var(--specimen-violet);
  box-shadow: 4px 4px 0 var(--specimen-ink);
  color: #fff;
  transform: translate(-1px, -1px);
}

.sites-filter-pill__count {
  color: var(--specimen-violet);
  font-size: .7rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.sites-filter-pill.is-active .sites-filter-pill__count {
  color: var(--specimen-lime);
}

.sites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 20.5rem), 1fr));
  gap: 1.5rem;
  padding: 0;
  margin: 2rem 0 0;
  list-style: none;
}

.sites-grid li {
  min-width: 0;
}

.site-card {
  position: relative;
  display: flex;
  height: 100%;
  flex-direction: column;
  border: 1.5px solid var(--specimen-ink);
  background: var(--specimen-white);
  box-shadow: 6px 6px 0 var(--specimen-violet-soft);
  color: var(--specimen-ink);
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.site-card:hover,
.site-card:focus-visible {
  box-shadow: 8px 8px 0 var(--specimen-violet);
  transform: translate(-3px, -3px);
}

.site-card__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .65rem 1rem;
  border-bottom: 1px solid var(--specimen-ink);
  background: var(--specimen-ice);
  transition: background-color 180ms ease;
}

.site-card:hover .site-card__bar,
.site-card:focus-visible .site-card__bar {
  background: var(--specimen-violet-soft);
}

.site-card__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: .45rem;
  font-size: .72rem;
  font-weight: 800;
}

.site-card__number {
  color: var(--specimen-ink);
  font-variant-numeric: tabular-nums;
}

.site-card__slash {
  color: var(--specimen-pink);
  font-weight: 900;
}

.site-card__tag {
  padding: .15rem .45rem;
  border: 1px solid var(--specimen-ink);
  background: var(--specimen-white);
  color: var(--specimen-ink);
  font-size: .68rem;
  font-weight: 800;
}

.site-card__tag[data-tone='violet'] {
  background: var(--specimen-violet-soft);
  color: var(--specimen-violet);
}

.site-card__tag[data-tone='coral'] {
  background: var(--specimen-coral-soft);
}

.site-card__tag[data-tone='lime'] {
  background: var(--specimen-lime);
}

.site-card__status {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  color: var(--specimen-muted);
  font-size: .66rem;
  font-weight: 800;
}

.site-card__ext {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: var(--specimen-violet);
  stroke-linecap: square;
  stroke-width: 1.8;
  transition: transform 180ms ease;
}

.site-card:hover .site-card__ext,
.site-card:focus-visible .site-card__ext {
  transform: translate(2px, -2px);
}

.site-card__body {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: 1.6rem 1.25rem 1.35rem;
  overflow: hidden;
}

.site-card__watermark {
  position: absolute;
  right: .75rem;
  bottom: -.65rem;
  color: transparent;
  font-size: 4.5rem;
  font-weight: 900;
  letter-spacing: -.08em;
  line-height: 1;
  pointer-events: none;
  -webkit-text-stroke: 1px rgb(108 92 231 / 18%);
  transition: -webkit-text-stroke-color 180ms ease;
}

.site-card:hover .site-card__watermark,
.site-card:focus-visible .site-card__watermark {
  -webkit-text-stroke-color: rgb(108 92 231 / 36%);
}

.site-card__name {
  position: relative;
  z-index: 1;
  font-size: clamp(1.35rem, 1.8vw, 1.65rem);
  font-weight: 850;
  letter-spacing: -.03em;
  line-height: 1.2;
  overflow-wrap: anywhere;
  transition: color 160ms ease;
}

.site-card:hover .site-card__name,
.site-card:focus-visible .site-card__name {
  color: var(--specimen-violet);
}

.site-card__host {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: baseline;
  gap: .4rem;
  margin-top: .7rem;
  color: var(--specimen-muted);
  font-size: .82rem;
  font-weight: 600;
  letter-spacing: .01em;
  overflow-wrap: anywhere;
  text-transform: none;
}

.site-card__host i {
  color: var(--specimen-violet);
  font-style: normal;
  font-weight: 900;
}

.site-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .75rem 1.25rem;
  border-top: 1px dashed var(--specimen-line);
}

.site-card__action {
  display: inline-flex;
  align-items: center;
  gap: .75rem;
  color: var(--specimen-violet);
  font-size: .7rem;
  font-weight: 800;
}

.site-card__action svg {
  width: 1.6rem;
  height: .8rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: square;
  stroke-width: 1.7;
  transition: transform 180ms ease;
}

.site-card:hover .site-card__action svg,
.site-card:focus-visible .site-card__action svg {
  transform: translateX(4px);
}

.sites-list-wrap {
  --sites-columns: 5.5rem minmax(0, 1.1fr) minmax(0, 1.2fr) 7rem 2.5rem;
  margin-top: 2rem;
}

.sites-list__columns {
  display: grid;
  grid-template-columns: var(--sites-columns);
  gap: 1rem;
  padding: .8rem 1rem;
  border-top: 1.5px solid var(--specimen-ink);
  border-bottom: 1px solid var(--specimen-ink);
  color: var(--specimen-muted);
  font-size: .69rem;
  font-weight: 800;
}

.sites-list__columns span:nth-child(4),
.sites-list__columns span:last-child {
  text-align: right;
}

.sites-list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.sites-list__row {
  display: grid;
  min-height: 5.5rem;
  grid-template-columns: var(--sites-columns);
  align-items: center;
  gap: 1rem;
  padding: .9rem 1rem;
  border-bottom: 1px solid var(--specimen-ink);
  color: var(--specimen-ink);
  text-decoration: none;
  transition: background-color 180ms ease, box-shadow 180ms ease;
}

.sites-list__row:hover,
.sites-list__row:focus-visible {
  background: var(--specimen-white);
  box-shadow: inset 6px 0 0 var(--specimen-violet);
}

.sites-list__number {
  position: relative;
  color: var(--specimen-ink);
  font-size: clamp(1.75rem, 2.5vw, 2.45rem);
  font-weight: 850;
  letter-spacing: -.08em;
  font-variant-numeric: tabular-nums;
}

.sites-list__number::after {
  position: absolute;
  top: 50%;
  right: .15rem;
  width: 1.4rem;
  height: 2px;
  background: var(--specimen-pink);
  content: '';
  transform: translateY(-50%) rotate(-55deg);
}

.sites-list__name {
  font-size: clamp(1.1rem, 1.6vw, 1.35rem);
  font-weight: 850;
  letter-spacing: -.03em;
  overflow-wrap: anywhere;
}

.sites-list__domain {
  color: var(--specimen-muted);
  font-size: .84rem;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-transform: none;
}

.sites-list__category {
  color: var(--specimen-violet);
  font-size: .74rem;
  font-weight: 800;
  text-align: right;
}

.sites-list__arrow {
  justify-self: end;
  color: var(--specimen-violet);
  transition: transform 180ms ease;
}

.sites-list__arrow svg {
  width: 2rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: square;
  stroke-width: 1.6;
}

.sites-list__row:hover .sites-list__arrow,
.sites-list__row:focus-visible .sites-list__arrow {
  transform: translateX(.3rem);
}

.sites-empty {
  padding: clamp(2.5rem, 5vw, 4rem) 2rem;
  border: 1.5px solid var(--specimen-ink);
  margin-top: 2rem;
  background: var(--specimen-white);
  box-shadow: 6px 6px 0 var(--specimen-violet-soft);
  text-align: center;
}

.sites-empty__code {
  margin: 0;
  color: var(--specimen-violet);
  font-size: .78rem;
  font-weight: 800;
}

.sites-empty__text {
  margin: .9rem 0 1.6rem;
  color: var(--specimen-muted);
  font-size: 1rem;
}

.sites-empty__reset {
  min-height: 3rem;
  padding: 0 1.75rem;
  border: 2px solid var(--specimen-ink);
  background: var(--specimen-violet);
  box-shadow: 5px 5px 0 var(--specimen-ink);
  color: #fff;
  font-size: .92rem;
  font-weight: 800;
  transition: box-shadow 160ms ease, transform 160ms ease;
}

.sites-empty__reset:hover {
  box-shadow: 2px 2px 0 var(--specimen-ink);
  transform: translate(3px, 3px);
}

.sites-page__end {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding-top: 2.5rem;
  color: var(--specimen-violet);
  font-size: .68rem;
  font-weight: 800;
}

.sites-page__end i {
  width: .9rem;
  aspect-ratio: 1;
  background: currentColor;
  clip-path: polygon(50% 0, 61% 38%, 100% 50%, 61% 62%, 50% 100%, 39% 62%, 0 50%, 39% 38%);
}

@media (max-width: 63.99rem) {
  .sites-list-wrap {
    --sites-columns: 4.5rem minmax(0, 1fr) minmax(0, 1fr) 2rem;
  }

  .sites-list__columns span:nth-child(4),
  .sites-list__category {
    display: none;
  }
}

@media (max-width: 47.99rem) {
  .sites-page {
    padding-top: 1.75rem;
  }

  .sites-page__registry-heading {
    display: block;
    margin-bottom: 1.25rem;
  }

  .sites-page__registry-heading p {
    margin-top: .85rem;
    font-size: .64rem;
  }

  .sites-page__deck {
    grid-template-columns: 1fr;
  }

  .sites-search__kbd {
    display: none;
  }

  .sites-view-toggle {
    width: 100%;
  }

  .sites-view-toggle button {
    flex: 1;
  }

  .sites-list__columns {
    display: none;
  }

  .sites-list__row {
    min-height: 4.5rem;
    grid-template:
      "number name arrow" auto
      "number domain arrow" auto / 3rem minmax(0, 1fr) 2rem;
    gap: .2rem .75rem;
    padding: 1rem .25rem;
  }

  .sites-list__row:hover,
  .sites-list__row:focus-visible {
    box-shadow: inset 4px 0 0 var(--specimen-violet);
  }

  .sites-list__number {
    grid-area: number;
    font-size: 1.35rem;
  }

  .sites-list__number::after {
    display: none;
  }

  .sites-list__name {
    grid-area: name;
    font-size: 1.12rem;
  }

  .sites-list__domain {
    grid-area: domain;
    font-size: .78rem;
  }

  .sites-list__arrow {
    grid-area: arrow;
  }

  .sites-page__end {
    justify-content: flex-start;
    gap: .75rem;
    font-size: .58rem;
  }

  .sites-page__end span:last-child {
    display: none;
  }
}
</style>
