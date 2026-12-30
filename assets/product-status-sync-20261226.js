// Keep the existing summary cards aligned with the shared product records.
try {
  const response = await fetch('assets/product-records-20261226.json', {cache: 'no-cache'})
  if (!response.ok) throw new Error('catalog unavailable')
  const {items} = await response.json()
  for (const card of document.querySelectorAll('.rc-book, .rc-game, #apps article, .rc-feature')) {
    const title = card.querySelector('h3')?.textContent.trim()
    const group = card.classList.contains('rc-book') ? 'books' : card.classList.contains('rc-game') ? 'games' : 'apps'
    const item = items.find(record => record.group === group && (card.dataset.recordId ? record.id === card.dataset.recordId : (record.name === title || (record.id === 'jobgo' && title?.startsWith('JOB고')))))
    if (!item) continue
    let detail = card.querySelector('a.rc-detail-link')
    if (!detail) { detail = document.createElement('a'); detail.className = 'rc-detail-link'; card.querySelector('h3')?.parentElement?.append(detail) }
    detail.href = `product-detail.html?id=${encodeURIComponent(item.id)}`
    if (!detail.textContent.trim()) detail.textContent = '상품 상세 보기 →'
    if (card.classList.contains('rc-feature')) continue
    const badge = card.querySelector('.rc-badge')
    if (badge) {
      badge.textContent = item.displayStatus || item.status
      badge.className = `rc-badge ${item.status === '출시' || item.status === '예스24 출시' ? 'rc-live' : 'rc-wait'}`
    }
    if (item.statusNote) {
      let note = card.querySelector('.record-status-note')
      if (!note) { note = document.createElement('p'); note.className = 'rc-small record-status-note'; card.querySelector('h3')?.after(note) }
      note.textContent = item.statusNote
    }
    let action = card.querySelector('a[data-record-cta]')
    if (!action && item.url) {
      action = item.id === 'life-ko' && item.kyoboUrl
        ? [...card.querySelectorAll('a.rc-link')].find(link => link.href === item.url)
        : card.querySelector('a.rc-link')
      if (!action) {
        action = document.createElement('a')
        action.className = 'rc-link'
        card.querySelector('div')?.append(action)
      }
      if (action) action.dataset.recordCta = item.id
    }
    if (action && item.url) {
      action.href = item.url
      if (!card.dataset.recordId || !action.textContent.trim()) action.textContent = `${item.action || '자세히 보기'} ↗`
    } else if (action && !item.url) {
      action.remove()
    }
  }
} catch {
  // The original static summary remains available if the catalog cannot load.
}
