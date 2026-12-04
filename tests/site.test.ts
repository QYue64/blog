import { describe, expect, it } from 'vitest'
import { externalLinks, getSiteBrand, keywords, siteNavigation } from '../composables/site'
import {
  allCategoryLabel,
  directoryCategories,
  directoryPath,
  directorySites,
  filterDirectory,
  getCategoryCount,
  searchDirectory
} from '../utils/site-directory'

describe('站点导航', () => {
  it('只暴露已批准的主导航', () => {
    expect(siteNavigation).toEqual([
      { label: '文章', to: '/articles' },
      { label: '关于', to: '/#about' },
      { label: '链接', to: '/#links' },
      { label: '站点导航', to: directoryPath }
    ])
  })

  it('保留四个现有外部入口', () => {
    expect(externalLinks.map(link => link.label)).toEqual(['笔记', 'AI', 'DSM', 'Terminal'])
    expect(externalLinks.every(link => link.target === '_blank')).toBe(true)
  })

  it('关键词来自真实内容主题', () => {
    expect(keywords).toEqual(['AI', 'HOMELAB', 'DOCKER', 'OPENCLAW', 'CLOUDFLARE', 'NOTES'])
  })

  it('根据当前内容路由切换品牌标识', () => {
    expect(getSiteBrand('/')).toBe('QYUE://HOME')
    expect(getSiteBrand('/articles')).toBe('QYUE://LOGS')
    expect(getSiteBrand(directoryPath)).toBe('QYUE://SITES')
    expect(getSiteBrand('/articles/10-cloudflare-worker-https-forward')).toBe('QYUE://ENTRY_010')
  })
})

describe('站点目录', () => {
  it('按配置顺序列出唯一的 HTTPS 站点', () => {
    expect(directorySites.slice(0, 8).map(site => site.name)).toEqual([
      'KEYO', 'T2A', '图床', '雀月AI', 'TIKO', '笔记', 'X Watch', '中转监控'
    ])
    expect(new Set(directorySites.map(site => site.href)).size).toBe(directorySites.length)
    expect(directorySites.every(site => new URL(site.href).protocol === 'https:')).toBe(true)
  })

  it('支持名称、域名和分类组合筛选，空搜索恢复完整目录', () => {
    expect(searchDirectory('  x WATCH ').map(site => site.href)).toContain('https://x.witque.com/')
    expect(searchDirectory('监控 aiam').map(site => site.name)).toEqual(['中转监控'])
    expect(searchDirectory('NOTE.WITQUE.CN').map(site => site.name)).toEqual(['笔记'])
    expect(searchDirectory('无匹配站点')).toEqual([])
    expect(searchDirectory('  ')).toEqual(directorySites)
  })

  it('支持按分类筛选并与关键词组合过滤', () => {
    expect(directoryCategories).toEqual([allCategoryLabel, '工具', 'AI', '协作', '记录', '监控'])
    expect(getCategoryCount(allCategoryLabel)).toBe(directorySites.length)
    expect(getCategoryCount('监控')).toBe(2)

    expect(filterDirectory('', allCategoryLabel)).toEqual(directorySites)
    expect(filterDirectory('', '监控').map(site => site.name)).toEqual(['X Watch', '中转监控'])
    expect(filterDirectory('queai', '工具').map(site => site.name)).toEqual(['KEYO', 'T2A', '图床'])
    expect(filterDirectory('witque', '工具')).toEqual([])
  })
})
