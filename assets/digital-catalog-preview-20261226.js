const tools = document.querySelector('#tools .rc-wrap')
const previousApps = document.querySelector('#apps')
if (tools && previousApps) {
  const root = document.createElement('div')
  root.id = 'record-sections'
  root.dataset.groups = 'kmong,gumroad,apps'
  tools.append(root)
  await import('./product-records-20261226.js?v=preview-2')
  if (root.querySelectorAll('.record-card').length) {
    tools.querySelector('.rc-tools')?.remove()
    tools.querySelector('p:has(a[href="catalog-items.html#kmong"])')?.remove()
    previousApps.remove()
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  } else root.remove()
}
