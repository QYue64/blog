<script setup lang="ts">
import { directorySites, searchDirectory } from '../../utils/site-directory'

const query = ref('')
const sites = computed(() => searchDirectory(query.value))
const count = computed(() => query.value.trim()
  ? `找到 ${sites.value.length} 个站点`
  : `共 ${directorySites.length} 个站点`)
</script>

<template>
  <section
    class="directory"
    aria-labelledby="directory-title"
  >
    <header class="directory__intro">
      <p class="directory__eyebrow">
        雀雀博客 <span aria-hidden="true">/</span> 工具索引
      </p>
      <h1 id="directory-title">
        站点导航
      </h1>
      <p class="directory__lede">
        雀雀的系统和工具，从这里出发。
      </p>

      <figure
        class="directory__art"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 360 252"
          fill="none"
        >
          <defs>
            <pattern
              id="directory-screen-print"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="1"
                cy="1"
                r=".75"
                fill="#2b204f"
              />
            </pattern>
          </defs>
          <path
            d="M36 94 98 29h178l-62 65zM79 228l46-46h163l-46 46z"
            fill="url(#directory-screen-print)"
            opacity=".19"
          />
          <g transform="rotate(-9 174 126)">
            <path
              d="M35 61h260l22 22v119H35z"
              fill="#d6cef9"
              stroke="#27213b"
              stroke-width="1.5"
            />
            <path
              d="M28 51h260l22 22v119H28z"
              fill="#fdfbff"
              stroke="#27213b"
              stroke-width="1.5"
            />
            <path
              d="M29 75h280v115H29z"
              fill="#e2d9ff"
            />
            <path
              d="M28 75h282M253 51v24M288 52v21h21"
              stroke="#27213b"
              stroke-width="1.5"
            />
            <path
              d="M253 88v91"
              stroke="#514475"
              stroke-width="1.5"
              stroke-dasharray="2 5"
            />
            <path
              d="M42 63h28m7 0h10m7 0h10"
              stroke="#5d4bc3"
              stroke-width="2"
            />
            <path
              d="M49 163h28l36-36h42l28-28h41M49 103h42l24 24m40 0 32 32h37M113 127v49"
              stroke="#534197"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <g
              fill="#fdfbff"
              stroke="#534197"
              stroke-width="2"
            >
              <circle
                cx="49"
                cy="103"
                r="4"
              />
              <circle
                cx="49"
                cy="163"
                r="4"
              />
              <circle
                cx="113"
                cy="176"
                r="4"
              />
              <circle
                cx="224"
                cy="99"
                r="4"
              />
              <circle
                cx="224"
                cy="159"
                r="4"
              />
            </g>
            <path
              d="m140 103 6 17 18 7-18 7-6 17-6-17-18-7 18-7z"
              fill="#6048c6"
              stroke="#e2d9ff"
              stroke-width="2"
            />
            <path
              d="M269 101h24m-24 6h17m-17 6h24m-24 6h14m-14 34h24m-24 6h24m-24 6h24m-24 6h24"
              stroke="#534197"
              stroke-width="1.5"
            />
          </g>
          <path
            d="M278 168h49v47h-49z"
            fill="#27213b"
          />
          <g transform="rotate(8 301 188)">
            <path
              d="M271 161h53v50h-53z"
              fill="#ffd76a"
              stroke="#27213b"
              stroke-width="1.5"
            />
            <path
              d="M277 167h41v38h-41z"
              stroke="#27213b"
              stroke-width="1"
              stroke-dasharray="2 2"
            />
            <path
              d="M288 195l18-18m-14 0h14v14"
              stroke="#27213b"
              stroke-width="2.5"
              stroke-linecap="square"
            />
          </g>
        </svg>
      </figure>
    </header>

    <div class="directory__index">
      <div class="directory__toolbar">
        <label class="directory__search">
          <span class="sr-only">搜索站点</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="m15 15 5 5m-3.9-9.45a5.55 5.55 0 1 1-11.1 0 5.55 5.55 0 0 1 11.1 0Z" />
          </svg>
          <input
            v-model="query"
            type="search"
            placeholder="搜索名称、域名或分类"
            autocomplete="off"
          >
        </label>
      </div>

      <div class="directory__heading">
        <h2>系统与工具</h2>
        <p role="status">
          {{ count }}
        </p>
      </div>

      <ul
        v-if="sites.length"
        class="directory__list"
        aria-label="系统与工具"
      >
        <li
          v-for="site in sites"
          :key="site.href"
        >
          <a
            class="directory__link"
            :href="site.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span
              class="directory__number"
              aria-hidden="true"
            >{{ site.number }}</span>
            <span class="directory__name">{{ site.name }}</span>
            <span class="directory__domain">{{ site.hostname }}</span>
            <span class="directory__category">{{ site.category }}</span>
            <svg
              class="directory__arrow"
              aria-hidden="true"
              viewBox="0 0 24 24"
            >
              <path d="M6 18 18 6M9 6h9v9" />
            </svg>
            <span class="sr-only">（在新标签页打开）</span>
          </a>
        </li>
      </ul>
      <p
        v-else
        class="directory__empty"
      >
        没有匹配的站点，试试其他关键词。
      </p>
    </div>
  </section>
</template>

<style scoped>
.directory {
  --directory-line: rgb(37 30 61 / 16%);
  --directory-accent: #5742b3;
  display: grid;
  width: min(100%, 74rem);
  grid-template-columns: minmax(16rem, .82fr) minmax(0, 1.75fr);
  align-items: start;
  gap: clamp(2rem, 6vw, 6rem);
  padding-block: clamp(3rem, 6vw, 5.5rem) 4rem;
  margin-inline: auto;
}

.directory__eyebrow {
  margin: 0;
  color: var(--specimen-muted);
  font-size: .875rem;
  font-weight: 500;
}

.directory__eyebrow span {
  margin-inline: .3rem;
  color: var(--directory-accent);
}

.directory__intro h1 {
  margin: 1rem 0;
  font-size: clamp(2.6rem, 4.3vw, 4.125rem);
  font-weight: 650;
  letter-spacing: -.055em;
  line-height: 1.12;
}

.directory__lede {
  max-width: 17em;
  margin: 0;
  color: var(--specimen-muted);
  font-size: 1rem;
  line-height: 1.75;
}

.directory__art {
  width: min(100%, 22rem);
  margin: 1.5rem 0 0;
}

.directory__art svg {
  display: block;
  width: 100%;
}

.directory__index {
  min-width: 0;
}

.directory__search {
  display: flex;
  min-height: 3rem;
  align-items: center;
  gap: .75rem;
  padding-inline: .875rem;
  border: 1px solid var(--directory-line);
  border-radius: .5rem;
  background: var(--specimen-white);
  color: var(--specimen-muted);
}

.directory__search:focus-within {
  outline: 2px solid var(--directory-accent);
  outline-offset: 2px;
}

.directory__search svg,
.directory__arrow {
  width: 1.125rem;
  height: 1.125rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.directory__search svg {
  flex: 0 0 auto;
}

.directory__search input {
  width: 100%;
  min-width: 0;
  min-height: 46px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--specimen-ink);
  font-size: 1rem;
}

.directory__search input::placeholder {
  color: var(--specimen-muted);
  opacity: 1;
}

.directory__heading {
  display: flex;
  min-height: 3rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-inline: .75rem;
  border-bottom: 1px solid var(--specimen-ink);
  margin-top: 1rem;
}

.directory__heading h2,
.directory__heading p {
  margin: 0;
  font-size: .875rem;
}

.directory__heading h2 {
  font-weight: 600;
}

.directory__heading p,
.directory__number,
.directory__domain,
.directory__category {
  color: var(--specimen-muted);
  font-size: .8125rem;
}

.directory__heading p,
.directory__number {
  font-variant-numeric: tabular-nums;
}

.directory__list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.directory__list li {
  border-bottom: 1px solid var(--directory-line);
}

.directory__link {
  display: grid;
  min-height: 3.75rem;
  grid-template-columns: 2rem minmax(7rem, 1fr) minmax(0, 1.25fr) 2.75rem 1.25rem;
  align-items: center;
  gap: 1rem;
  padding: .625rem .75rem;
  text-decoration: none;
  transition: background-color 160ms ease-out, color 160ms ease-out;
}

.directory__link:hover,
.directory__link:focus-visible {
  background: var(--specimen-white);
  color: var(--directory-accent);
}

.directory__name {
  font-size: 1.125rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.directory__domain,
.directory__number {
  font-family: var(--specimen-mono);
}

.directory__domain {
  overflow-wrap: anywhere;
}

.directory__category {
  text-align: right;
}

.directory__arrow {
  justify-self: end;
  color: var(--directory-accent);
}

.directory__empty {
  padding: 1.5rem .75rem;
  border-bottom: 1px solid var(--directory-line);
  margin: 0;
  color: var(--specimen-muted);
}

@media (max-width: 55rem) {
  .directory {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
    padding-top: 2.5rem;
  }

  .directory__intro {
    position: relative;
    min-height: 7.5rem;
    padding-right: clamp(0rem, calc(40vw - 8rem), 13rem);
  }

  .directory__intro h1 {
    margin-block: .75rem;
  }

  .directory__art {
    position: absolute;
    top: 50%;
    right: 0;
    width: clamp(0rem, calc(40vw - 9rem), 12rem);
    margin: 0;
    transform: translateY(-50%);
  }
}

@media (max-width: 38rem) {
  .directory__intro {
    min-height: auto;
    padding-right: 6.75rem;
  }

  .directory__art {
    width: 6.5rem;
  }

  .directory__link {
    min-height: 4.25rem;
    grid-template: "number name category arrow" auto "number domain category arrow" auto / 1.5rem minmax(0, 1fr) auto 1.125rem;
    gap: .125rem .625rem;
  }

  .directory__number { grid-area: number; }
  .directory__name { grid-area: name; }
  .directory__domain { grid-area: domain; }
  .directory__category { grid-area: category; }
  .directory__arrow { grid-area: arrow; }
}

@media (max-width: 22.5rem) {
  .directory__intro {
    padding-right: 0;
  }

  .directory__art {
    display: none;
  }
}
</style>
