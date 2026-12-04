export const directoryPath = '/sites'

// 按展示顺序维护；新增站点只需在此追加一项。
export const directorySites = [
  { name: 'KEYO', href: 'https://cdk.queai.de/', category: '工具' },
  { name: 'T2A', href: 'https://t2a.queai.de/', category: '工具' },
  { name: '图床', href: 'https://img.queai.de/', category: '工具' },
  { name: '雀月AI', href: 'https://witque.com/', category: 'AI' },
  { name: 'TIKO', href: 'https://tiko.witque.cn/', category: '协作' },
  { name: '笔记', href: 'https://note.witque.cn/', category: '记录' },
  { name: 'X Watch', href: 'https://x.witque.com/', category: '监控' },
  { name: '中转监控', href: 'https://aiam.witque.cn/', category: '监控' }
].map((site, index) => ({
  ...site,
  hostname: new URL(site.href).hostname,
  number: String(index + 1).padStart(2, '0')
}))

export function searchDirectory (query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)

  return directorySites.filter(({ name, hostname, href, category }) => {
    const searchable = `${name} ${hostname} ${href} ${category}`.toLowerCase()
    return terms.every(term => searchable.includes(term))
  })
}
