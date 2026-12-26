const element = (tag, className, text) => {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text) el.textContent = text
  return el
}

export async function renderBookExtras(root, item, gallery) {
  const senior = item.id === 'km-932130'
  const block = element('section', 'book-extras')
  block.append(element('h2', '', '전자책 살펴보기'))
  const pages = [...(item.cover ? [item.cover] : []), ...(gallery[item.id] || [])]
  if (pages.length > 1) {
    const open = element('button', 'book-preview-open', `전자책 미리보기 · ${pages.length}쪽`)
    open.type = 'button'
    open.addEventListener('click', () => showPreview(open, item.name, pages))
    block.append(open, element('p', 'book-note', senior ? '판매처에 공개된 표지와 사용 안내, 목차입니다.' : '출판 전 검토본의 일부입니다. 실제 전자책 구성과 다를 수 있습니다.'))
  } else block.append(element('p', 'book-note', '공개할 수 있는 내지 미리보기를 확인 중입니다.'))
  try {
    const response = await fetch('assets/book-toc-preview-20261226.json', {cache:'no-cache'})
    const tocData = response.ok ? await response.json() : {}
    const toc = senior ? {edition:'판매처 공개 목차의 단원별 요약입니다.',items:['글씨와 소리 설정','카카오톡 사진·영상 주고받기','사진 보관','지도와 버스 이용','키오스크 주문','병원·관공서 예약','사기 문자와 전화 구별','비밀번호와 인증번호 보호','AI와 대화 시작','사진 글자 읽기와 번역','AI 답변 확인','영상 카드 만들기'].map((title,index)=>({title:`${index+1}단원 · ${title}`}))} : tocData[item.id]
    if (toc) {
      const details = element('details', 'book-toc')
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

function showPreview(trigger, title, pages) {
  const dialog = element('dialog', 'book-dialog')
  dialog.setAttribute('aria-label', `${title} 전자책 미리보기`)
  const header = element('div', 'book-dialog-header')
  const heading = element('h2', '', title)
  const close = element('button', '', '닫기'); close.type = 'button'
  header.append(heading, close)
  const stage = element('div', 'book-stage')
  const image = element('img', 'book-page'); image.alt = `${title} 미리보기`
  stage.append(image)
  const controls = element('div', 'book-controls')
  const previous = element('button', '', '이전'); previous.type = 'button'
  const counter = element('span', 'book-counter'); counter.setAttribute('aria-live', 'polite')
  const next = element('button', '', '다음'); next.type = 'button'
  const zoom = element('button', '', '확대'); zoom.type = 'button'; zoom.setAttribute('aria-pressed', 'false')
  controls.append(previous, counter, next, zoom); dialog.append(header, stage, controls)
  document.body.append(dialog)
  let index = 0, start = null
  const show = () => { image.src = pages[index]; image.alt = `${title} 미리보기 ${index + 1}쪽`; counter.textContent = `${index + 1} / ${pages.length}`; previous.disabled = index === 0; next.disabled = index === pages.length - 1 }
  previous.addEventListener('click', () => { if(index > 0) { index--; show() } })
  next.addEventListener('click', () => { if(index < pages.length - 1) { index++; show() } })
  zoom.addEventListener('click', () => { const active = stage.classList.toggle('is-zoomed'); zoom.textContent = active ? '축소' : '확대'; zoom.setAttribute('aria-pressed', String(active)) })
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => { dialog.remove(); trigger.focus() }, {once:true})
  dialog.addEventListener('keydown', event => { if(event.key === 'ArrowLeft') previous.click(); if(event.key === 'ArrowRight') next.click() })
  stage.addEventListener('touchstart', event => { start = event.touches[0].clientX }, {passive:true})
  stage.addEventListener('touchend', event => { if(start === null || stage.classList.contains('is-zoomed')) return; const delta = event.changedTouches[0].clientX - start; if(delta > 50) previous.click(); if(delta < -50) next.click(); start = null }, {passive:true})
  show(); dialog.showModal(); close.focus()
}
