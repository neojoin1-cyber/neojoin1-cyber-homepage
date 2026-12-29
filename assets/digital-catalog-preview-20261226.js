const tools = document.querySelector('#tools .rc-wrap')
const previousApps = document.querySelector('#apps')
if (tools && previousApps) {
  const root = document.createElement('div')
  root.id = 'record-sections'
  root.dataset.groups = 'kmong,gumroad,apps'
  tools.append(root)
  await import('./product-records-20261226.js?v=20261229km9')
  if (root.querySelectorAll('.record-card').length) {
    tools.querySelector('.rc-tools')?.remove()
    tools.querySelector('p:has(a[href="catalog-items.html#kmong"])')?.remove()
    previousApps.remove()
    tools.querySelector(':scope > .rc-kicker')?.remove()
    tools.querySelector(':scope > h2')?.remove()
    const nav = document.querySelector('.rc-catalog-hero .rc-jump')
    if (nav) {
      nav.replaceChildren(...[['#kmong','크몽'],['#gumroad','글로벌 상품'],['#apps','앱·서비스']].map(([href,label]) => { const a = document.createElement('a'); a.href = href; a.textContent = label; return a }))
    }
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  } else root.remove()
}
