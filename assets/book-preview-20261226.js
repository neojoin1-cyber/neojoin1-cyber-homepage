const element = (tag, className, text) => {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text) el.textContent = text
  return el
}

export async function renderBookExtras(root, item, gallery) {
  const senior = item.id === 'km-932130'
  const topik = item.id.startsWith('topik-')
  const block = element('section', 'book-extras')
  block.id = 'book-extras'
  block.append(element('h2', '', '전자책 살펴보기'))
  const responseMeta = await fetch('assets/book-preview-meta-20261226.json', {cache:'no-cache'}).catch(() => null)
  const meta = responseMeta?.ok ? await responseMeta.json() : {}
  const pages = [...(item.cover ? [item.cover] : []), ...(gallery[item.id] || [])].map((src,index) => ({src,label:meta[src]?.label || (item.cover && index === 0 ? '표지' : '공개 미리보기 발췌')}))
  if (pages.length > 1) {
    const open = element('button', 'book-preview-open', `전자책 미리보기 · ${pages.length}개 장면`)
    open.id = 'open-book-preview'
    open.type = 'button'
    open.addEventListener('click', () => showPreview(open, item, pages))
    block.append(open, element('p', 'book-note', senior ? '판매처에 공개된 표지와 사용 안내, 목차입니다.' : topik ? 'PBT TOPIK II 3·4급 대비 1226f 본책 감수본의 표지와 학습 지면입니다. 쪽수는 본책 PDF 기준이며 출간판은 달라질 수 있습니다.' : item.id === 'life-ko' ? '2026-12-26 보완 검토본 A5 PDF의 발췌이며 판매판과 다를 수 있습니다. 제도·이용 정보는 관련 기관의 최신 안내를 확인하세요.' : item.id.startsWith('life-') ? '등록 보류된 보완2 EPUB 원문을 세로형으로 재배치한 발췌입니다. 영어판의 PDF 지면은 별도 보완 검토본이며 실제 판매판과 다를 수 있습니다. 제도·이용 정보는 관련 기관의 최신 안내를 확인하세요.' : '출판 전 검토본의 일부입니다. 실제 전자책 구성과 다를 수 있습니다.'))
  } else block.append(element('p', 'book-note', '공개할 수 있는 내지 미리보기를 확인 중입니다.'))
  try {
    const response = await fetch('assets/book-toc-preview-20261226.json', {cache:'no-cache'})
    const tocData = response.ok ? await response.json() : {}
    const toc = senior ? {edition:'판매처 공개 목차의 단원별 요약입니다.',items:['글씨와 소리 설정','카카오톡 사진·영상 주고받기','사진 보관','지도와 버스 이용','키오스크 주문','병원·관공서 예약','사기 문자와 전화 구별','비밀번호와 인증번호 보호','AI와 대화 시작','사진 글자 읽기와 번역','AI 답변 확인','영상 카드 만들기'].map((title,index)=>({title:`${index+1}단원 · ${title}`}))} : tocData[item.id]
    if (toc) {
      const details = element('details', 'book-toc')
      details.id = 'book-toc'
      details.append(element('summary', '', `${senior ? '단원 요약 보기' : '전체 목차 보기'} · ${toc.items.length}개 항목`), element('p', 'book-note', toc.edition))
      const search = element('input', 'book-search')
      search.type = 'search'; search.placeholder = '목차 검색'; search.setAttribute('aria-label', `${item.name} 목차 검색`)
      const count = element('p', 'book-note', `${toc.items.length}개 항목`)
      const list = element('ol', 'book-toc-list')
      const rows = toc.items.map(entry => {
        const li = element('li', '', `${entry.title}${entry.page ? ` · ${entry.unit || '전자책'} ${entry.page}쪽` : ''}`)
        list.append(li)
        return {li, title:entry.title.toLocaleLowerCase()}
      })
      search.addEventListener('input', () => {
        const value = search.value.trim().toLocaleLowerCase()
        let matches = 0
        for (const row of rows) { row.li.hidden = !row.title.includes(value); if (!row.li.hidden) matches++ }
        count.textContent = `${matches}개 항목`
      })
      details.append(search, count, list); block.append(details)
    } else block.append(element('p', 'book-note', '전체 목차는 해당 판본 확인 후 안내합니다.'))
  } catch { block.append(element('p', 'book-note', '목차 정보를 불러오지 못했습니다.')) }
  root.append(block)
}

function showPreview(trigger, item, pages) {
  const title = item.name
  const dialog = element('dialog', 'book-dialog')
  dialog.setAttribute('aria-label', `${title} 전자책 미리보기`)
  const header = element('div', 'book-dialog-header')
  const heading = element('h2', '', title)
  const close = element('button', '', '닫기'); close.type = 'button'
  const sound = element('button', 'book-sound'); sound.type = 'button'
  let soundEnabled = true, audioContext = null
  try { soundEnabled = localStorage.getItem('book-preview-sound') !== 'off' } catch {}
  const updateSound = () => { sound.textContent = soundEnabled ? '소리 끄기' : '소리 켜기'; sound.setAttribute('aria-pressed', String(soundEnabled)); sound.setAttribute('aria-label', soundEnabled ? '책장 소리 끄기' : '책장 소리 켜기') }
  sound.addEventListener('click', () => { soundEnabled = !soundEnabled; try { localStorage.setItem('book-preview-sound', soundEnabled ? 'on' : 'off') } catch {}; updateSound() })
  updateSound(); header.append(heading, sound, close)
  const stage = element('div', 'book-stage')
  const sheet = element('div', 'book-sheet')
  let image = element('img', 'book-page'); image.alt = `${title} 미리보기`
  const watermark = element('span', 'book-watermark', '공개 견본 · 설탕과소금')
  watermark.setAttribute('aria-hidden', 'true')
  sheet.append(image); stage.append(sheet, watermark)
  const origin = element('p', 'book-original'); origin.setAttribute('aria-live', 'polite')
  const loading = element('p', 'book-loading'); loading.setAttribute('role', 'status'); loading.hidden = true
  const controls = element('div', 'book-controls')
  const previous = element('button', '', '이전'); previous.type = 'button'
  const counter = element('span', 'book-counter'); counter.setAttribute('aria-live', 'polite')
  const next = element('button', '', '다음'); next.type = 'button'
  const zoom = element('button', '', '확대'); zoom.type = 'button'; zoom.setAttribute('aria-pressed', 'false')
  const groups = element('div', 'book-groups')
  const highlights = element('button', '', '처음 10장'); highlights.type = 'button'
  const more = element('button', '', `더 둘러보기 · ${Math.max(0, pages.length - 10)}장`); more.type = 'button'
  if (pages.length > 10) groups.append(highlights, more)
  const hint = element('p', 'book-hint', '지면의 왼쪽·오른쪽을 누르거나 밀어서 넘길 수 있습니다. 확대 중에는 지면을 이동할 수 있습니다.')
  const store = item.status === '예스24 출시' && item.url?.startsWith('https://www.yes24.com/') ? element('a', 'book-store', 'YES24에서 구매하기') : null
  const kyobo = item.id === 'life-ko' && item.kyoboUrl ? element('a', 'book-store', '교보문고에서 구매하기') : null
  if (kyobo) { kyobo.href = item.kyoboUrl; kyobo.target = '_blank'; kyobo.rel = 'noopener noreferrer'; kyobo.hidden = true }
  if (store) { store.href = item.url; store.target = '_blank'; store.rel = 'noopener noreferrer'; store.hidden = true }
  controls.append(previous, counter, next, zoom); dialog.append(header, stage, origin, loading, groups, controls, hint); if (kyobo) dialog.append(kyobo); if (store) dialog.append(store)
  document.body.append(dialog)
  // Keep rapid requests separate from the page that has actually finished loading.
  let requestedIndex = 0, displayedIndex = -1, generation = 0, closed = false, start = null, suppressClickUntil = 0
  const imageCache = new Map()
  const playTurnSound = () => {
    if (!soundEnabled || stage.classList.contains('is-zoomed')) return
    try {
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context) return
      audioContext ||= new Context()
      if (audioContext.state === 'suspended') audioContext.resume().catch(() => {})
      const duration = .13, buffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * duration), audioContext.sampleRate), samples = buffer.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length)
      const source = audioContext.createBufferSource(), filter = audioContext.createBiquadFilter(), gain = audioContext.createGain(), now = audioContext.currentTime
      source.buffer = buffer; filter.type = 'bandpass'; filter.frequency.value = 1800; filter.Q.value = .7
      gain.gain.setValueAtTime(.0001, now); gain.gain.exponentialRampToValueAtTime(.025, now + .012); gain.gain.exponentialRampToValueAtTime(.0001, now + duration)
      source.connect(filter).connect(gain).connect(audioContext.destination); source.start(now); source.stop(now + duration)
    } catch {}
  }
  const loadPage = index => {
    if (imageCache.has(index)) return imageCache.get(index).promise
    const candidate = new Image()
    let rejectLoad, settled = false
    const promise = new Promise((resolve, reject) => {
      rejectLoad = reject
      candidate.onload = async () => {
        try { if (candidate.decode) await candidate.decode() } catch {}
        if (settled) return
        settled = true
        if (candidate.naturalWidth) resolve(candidate); else reject(new Error('Image decoding failed'))
      }
      candidate.onerror = () => { if (!settled) { settled = true; reject(new Error('Image loading failed')) } }
      candidate.src = pages[index].src
    })
    promise.catch(() => {})
    imageCache.set(index, {promise, cancel: () => {
      if (!settled) { settled = true; candidate.onload = null; candidate.onerror = null; candidate.removeAttribute('src'); rejectLoad(new Error('Image request superseded')) }
    }})
    return promise
  }
  const pruneCache = center => {
    const keep = new Set([center - 1, center, center + 1, displayedIndex])
    for (const [index, entry] of imageCache) if (!keep.has(index)) { entry.cancel(); imageCache.delete(index) }
  }
  const prefetchNeighbors = index => {
    pruneCache(index)
    for (const neighbor of [index - 1, index + 1]) if (neighbor >= 0 && neighbor < pages.length) loadPage(neighbor)
  }
  const updateControls = () => { previous.disabled = requestedIndex === 0; next.disabled = requestedIndex === pages.length - 1 }
  const requestPage = async (index, animate = false) => {
    const request = ++generation
    requestedIndex = index; updateControls(); pruneCache(index)
    if (animate) playTurnSound()
    if (index === displayedIndex) { loading.hidden = true; stage.removeAttribute('aria-busy'); if (kyobo) kyobo.hidden = index !== pages.length - 1; if (store) store.hidden = index !== pages.length - 1; prefetchNeighbors(index); return }
    loading.textContent = `${index + 1}쪽을 불러오는 중입니다.`; loading.hidden = false; stage.setAttribute('aria-busy', 'true'); if (kyobo) kyobo.hidden = true; if (store) store.hidden = true
    try {
      const candidate = await loadPage(index)
      if (closed || request !== generation) return
      const direction = index < displayedIndex ? -1 : 1
      candidate.className = 'book-page'; candidate.alt = `${title} ${pages[index].label}`; sheet.replaceChildren(candidate); image = candidate
      origin.textContent = pages[index].label; counter.textContent = `${index + 1} / ${pages.length}`
      displayedIndex = index; loading.hidden = true; stage.removeAttribute('aria-busy')
      highlights.setAttribute('aria-pressed', String(index < 10)); more.setAttribute('aria-pressed', String(index >= 10))
      if (kyobo) kyobo.hidden = index !== pages.length - 1; if (store) store.hidden = index !== pages.length - 1
      if (animate) { image.classList.remove('is-turning', 'is-turning-back'); void image.offsetWidth; if (direction < 0) image.classList.add('is-turning-back'); image.classList.add('is-turning') }
      prefetchNeighbors(index)
    } catch {
      if (closed || request !== generation) return
      imageCache.delete(index); requestedIndex = Math.max(0, displayedIndex); updateControls(); stage.removeAttribute('aria-busy')
      loading.textContent = `${index + 1}쪽을 불러오지 못했습니다. 다시 시도해 주세요.`; loading.hidden = false
      const retry = element('button', '', '재시도'); retry.type = 'button'; retry.addEventListener('click', () => requestPage(index)); loading.append(' ', retry)
      if (kyobo) kyobo.hidden = displayedIndex !== pages.length - 1; if (store) store.hidden = displayedIndex !== pages.length - 1
    }
  }
  previous.addEventListener('click', () => { if(requestedIndex > 0) requestPage(requestedIndex - 1, true) })
  next.addEventListener('click', () => { if(requestedIndex < pages.length - 1) requestPage(requestedIndex + 1, true) })
  highlights.addEventListener('click', () => { if (requestedIndex !== 0 || displayedIndex !== 0) requestPage(0, true) })
  more.addEventListener('click', () => { if (requestedIndex !== 10 || displayedIndex !== 10) requestPage(10, true) })
  zoom.addEventListener('click', () => { const active = stage.classList.toggle('is-zoomed'); zoom.textContent = active ? '축소' : '확대'; zoom.setAttribute('aria-pressed', String(active)) })
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => { closed = true; generation++; for (const entry of imageCache.values()) entry.cancel(); imageCache.clear(); if (audioContext) audioContext.close().catch(() => {}); dialog.remove(); trigger.focus() }, {once:true})
  dialog.addEventListener('keydown', event => {
    if (stage.classList.contains('is-zoomed')) return
    if(event.key === 'ArrowLeft') { event.preventDefault(); previous.click() }
    if(event.key === 'ArrowRight') { event.preventDefault(); next.click() }
  })
  stage.addEventListener('click', event => {
    if (stage.classList.contains('is-zoomed') || Date.now() < suppressClickUntil || event.detail === 0) return
    const bounds = stage.getBoundingClientRect()
    if (event.clientX - bounds.left < bounds.width / 2) previous.click(); else next.click()
  })
  stage.addEventListener('touchstart', event => { suppressClickUntil = 0; start = event.touches.length === 1 ? {x:event.touches[0].clientX, y:event.touches[0].clientY} : null }, {passive:true})
  stage.addEventListener('touchend', event => {
    if (!start || stage.classList.contains('is-zoomed')) { start = null; return }
    const dx = event.changedTouches[0].clientX - start.x, dy = event.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { suppressClickUntil = Date.now() + 500; if(dx > 0) previous.click(); else next.click() }
    start = null
  }, {passive:true})
  stage.addEventListener('touchcancel', () => { start = null }, {passive:true})
  counter.textContent = `— / ${pages.length}`; updateControls(); dialog.showModal(); requestPage(0); close.focus()
}
