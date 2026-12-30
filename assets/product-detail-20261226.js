import { descriptions } from './product-records-20261226.js'
import { renderBookExtras } from './book-preview-20261226.js?v=20261230kyobo'
import { usageFor, usageIcon } from './product-usage-20261226.js'

const existingBookGallery = {
  job1: ['assets/gallery-followup-20261226/8ac68a9de1ca9475c7a2.webp', 'assets/gallery-followup-20261226/915a983ccf12fdefa3b4.webp'],
  job3: ['assets/gallery-followup-20261226/c26d21318b2182607485.webp'],
  job4: ['assets/gallery-followup-20261226/9b5ef06faa482746950d.webp', 'assets/gallery-followup-20261226/4be0e8dddc20d1be75aa.webp'],
  history: ['assets/gallery-followup-20261226/3d1f10958e125c2ddc86.webp']
}

const root = document.querySelector('#product-detail')
const make = (tag, className, value) => { const el = document.createElement(tag); if (className) el.className = className; if (value) el.textContent = value; return el }
const anchor = (href, label, secondary = false) => { const a = make('a', `detail-button${secondary ? ' secondary' : ''}`, label); a.href = href; if (/^https:\/\//.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer' }; return a }
const img = (src, alt) => { const element = document.createElement('img'); element.src = src; element.alt = alt; element.loading = 'lazy'; return element }
const section = (title, text) => { const el = make('section', 'detail-section'); el.append(make('h2', '', title)); if (text) el.append(make('p', '', text)); return el }

try {
  const response = await fetch('assets/product-records-20261226.json', {cache:'no-cache'})
  if (!response.ok) throw new Error('catalog unavailable')
  const data = await response.json()
  const retailResponse = await fetch('assets/retail-preview-index-20261226.json', {cache:'no-cache'})
  const retailGallery = retailResponse.ok ? await retailResponse.json() : {}
  const priceResponse = await fetch('assets/public-product-prices-20261226.json', {cache:'no-cache'}).catch(() => null)
  const priceData = priceResponse?.ok ? await priceResponse.json() : {}
  const gumroad = data.gumroad.map(([slug, name, overrides = {}]) => ({...data.gumroadDefaults, id:`gumroad-${slug}`, group:'gumroad', name, edition:/sample|lite/i.test(slug) ? '무료 샘플' : data.gumroadDefaults.edition, url:`https://sugarandsalt.gumroad.com/l/${slug}`, action:/sample|lite/i.test(slug) ? '무료 샘플 보기' : 'Gumroad에서 보기', audience:descriptions[slug], ...overrides}))
  const items = [...data.items, ...gumroad]
  const id = new URLSearchParams(location.search).get('id')
  const item = items.find(x => x.id === id)
  if (!item) throw new Error('unknown product')
  root.replaceChildren()
  document.title = `${item.cardTitle || item.name} | 설탕과소금 상품 상세`
  const hero = make('section', 'detail-hero')
  const copy = make('div')
  copy.append(make('span', 'detail-badge', item.displayStatus || item.status), make('h1', '', item.cardTitle || item.name), make('p', 'detail-lead', item.audience || `${item.edition}을 살펴보세요.`), make('p', 'detail-meta', `${item.edition} · ${item.seller}`))
  if (item.statusNote) copy.append(make('p', 'detail-meta', item.statusNote))
  if (item.availabilityNote) copy.append(make('p', 'detail-meta', item.availabilityNote))
  const actions = make('div', 'detail-actions')
  const bookLike = item.group === 'books' || item.id === 'km-932130'
  if (bookLike) {
    const preview = anchor('#open-book-preview', '전자책 미리보기')
    preview.addEventListener('click', event => { const button = document.querySelector('#open-book-preview'); if (button) { event.preventDefault(); button.click(); document.querySelector('.book-dialog')?.addEventListener('close', () => preview.focus(), {once:true}) } })
    const toc = anchor('#book-toc', item.group === 'books' ? '전체 목차' : '단원 구성', true)
    toc.addEventListener('click', event => { const details = document.querySelector('#book-toc'); if (details) { event.preventDefault(); details.open = true; details.scrollIntoView({behavior:'smooth',block:'start'}); details.querySelector('summary')?.focus() } })
    actions.append(preview, toc)
  }
  if (!bookLike && (item.cover || retailGallery[item.id]?.length)) actions.append(anchor('#product-media', '실제 자료 보기', true))
  if (item.id === 'noli') actions.append(anchor('https://sugarandsalt.itch.io/noli', '브라우저 무료 체험 · itch.io'))
  if (item.id === 'life-ko' && item.kyoboUrl) actions.append(anchor(item.kyoboUrl, '교보문고에서 보기'))
  if (item.url) actions.append(anchor(item.url, item.action || '자세히 보기'))
  else actions.append(anchor('mailto:admin@gyo6.kr?subject=상품%20출시%20문의', '출시 문의'))
  actions.append(anchor(`catalog-items.html#${item.group}`, '상품 목록 보기', true))
  copy.append(actions)
  hero.append(copy)
  const heroImage = ['last','pocha'].includes(item.id) ? retailGallery[item.id]?.[0] : item.cover || (!bookLike && retailGallery[item.id]?.[0])
  if (heroImage) hero.append(img(heroImage, item.id === 'zerohold' ? 'ZeroHold 공개 화면, 표시된 점검 수치는 예시' : `${item.name} ${item.group === 'books' ? '표지' : '상품 소개 이미지'}`))
  if (!bookLike && heroImage) hero.classList.add('detail-hero-product')
  hero.querySelector('img')?.classList.add('detail-cover')
  root.append(hero)
  const usage = usageFor(item.id)
  if (usage) {
    const example = section('이렇게 살펴보세요', '활용 예시 · 가상의 구성 설명이며 실제 제품 화면이 아닙니다.')
    example.classList.add('detail-usage')
    const steps = make('ol', 'usage-steps')
    usage.forEach((text,index) => { const step = make('li'), copy = make('div', 'usage-step-copy'); copy.append(make('span', '', ['준비','사용','확인'][index]), make('strong', '', text)); step.append(usageIcon(index), copy); steps.append(step) })
    example.append(steps); root.append(example)
  }
  const info = section('누구에게, 무엇을', item.audience || `${item.name} · ${item.edition}`)
  if (item.id === 'zerohold') info.append(make('p', 'detail-source', '공개 사이트 화면의 주문·점검 수치는 설명을 위한 예시입니다.'))
  info.append(make('p', 'detail-source', `제공 형태: ${item.edition} · 현재 상태: ${item.displayStatus || item.status}${item.statusNote ? ` · ${item.statusNote}` : ''} · 정보 기준일: ${item.checkedAt || data.checkedAt}`))
  if (priceData.prices?.[item.id]) info.append(make('p', 'detail-meta', `${priceData.prices[item.id]} · 판매처 ${priceData.checkedAt} 확인, 구매 전 최종 가격을 확인하세요.`))
  if (item.id === 'km-932130') {
    info.append(make('p', 'detail-meta', 'PDF 27쪽 · 판매처에서 최종 구성을 확인하세요.'))
    const contents = document.createElement('details')
    contents.append(make('summary', '', '12단원 구성 보기'))
    contents.append(make('p', '', '스마트폰 설정과 사진·지도 활용, 생활 속 예약과 보안, AI 대화·번역과 정보 확인, 영상 카드 만들기를 단계별로 다룹니다.'))
    info.append(contents)
  }
  if (item.group === 'games' && item.status !== '출시') info.append(make('p', 'detail-source', '공개 체험은 등급·심사 및 안전한 공개 조건 확인 후 안내합니다.'))
  if (item.id === 'last') info.append(make('p', 'detail-source', 'PC판 개발 완료 · 출시 절차 진행 중. 기존 빌드는 STOVE에 업로드했으며, 등급·심사 절차와 최신 1.3.1 및 영어판의 출시 여부는 별도 확인이 필요합니다. 직접 작성한 고유 사건 143건(7 + 60 + 60 + 16)과 정기 조사 4,800개 조합은 별개의 구성입니다.'))
  if (item.id === 'pocha') info.append(make('p', 'detail-source', '개발 완료 · 출시 절차 진행 중. 플랫폼별 검토와 실제 환경 확인이 남아 있으며 공개 출시는 확정되지 않았습니다. 화면은 개발판의 초기 플레이 장면입니다.'))
  root.append(info)
  if (bookLike) await renderBookExtras(root, item, retailGallery)
  const media = section(item.group === 'books' ? '책을 살펴보세요' : '실제 화면과 자료')
  media.id = 'product-media'
  const grid = make('div', 'detail-gallery')
  let gallery = item.cover ? [{src:item.cover, caption:item.group === 'books' ? '실제 표지' : '기존 소개 화면'}] : []
  if (['last','pocha'].includes(item.id)) gallery = []
  if (item.id === 'stella' || item.id === 'stella-toss') gallery = [{src:'assets/stella-match-journey.webp',caption:'스텔라 매치 여정 화면'}, {src:'assets/stella-match-gameplay.webp',caption:'스텔라 매치 플레이 화면'}, {src:'assets/stella-match-world.webp',caption:'스텔라 매치 월드 화면'}]
  if (item.id === 'ad-factory') gallery.push(...[1,2,3,4].map(n=>({src:`assets/ad-creative-factory-step-0${n}.webp`,caption:`광고 제작 안내 화면 ${n}`})))
  if (item.id === 'miovera') gallery.push(...[1,2,3].map(n=>({src:`assets/miovera-free-page-0${n}.webp`,caption:`동화 공개 예시 ${n}`})))
  if (existingBookGallery[item.id]) gallery.push(...existingBookGallery[item.id].map((src,index) => ({src,caption:`기존 교재 소개 이미지 ${index+1}`})))
  if (retailGallery[item.id]) gallery.push(...retailGallery[item.id].slice(0, bookLike ? 3 : undefined).map((src,index) => ({src,caption:item.id === 'zerohold' ? '공개 사이트 화면 · 표시된 점검 수치는 예시' : `${item.group === 'books' ? '교재 제작 검토본 발췌' : item.group === 'games' && item.status !== '출시' ? (item.displayStatus === '개발 완료' ? '개발 완료 게임 화면' : '개발 중인 게임 화면') : '상품 소개 이미지'} ${index+1}`})))
  const moreGrid = make('div', 'detail-gallery')
  gallery.forEach((picture,index) => { const figure = make('figure'); const open = document.createElement('a'); open.href = picture.src; open.target = '_blank'; open.rel = 'noopener noreferrer'; open.append(img(picture.src, `${item.name} ${picture.caption}`)); figure.append(open, make('figcaption','',`${picture.caption} · 눌러 크게 보기`)); (bookLike && index >= 3 ? moreGrid : grid).append(figure) })
  if (grid.children.length) {
    media.append(grid)
    if (moreGrid.children.length) { const more = make('details', 'detail-gallery-more'); more.append(make('summary', '', '소개 이미지 더 보기'), moreGrid); media.append(more) }
  }
  else { media.querySelector('h2').textContent = '상품 구성 안내'; const summary=make('div','detail-summary'); summary.append(make('span','','상품 설명 요약 · 실제 화면 아님'),make('strong','',item.name),make('p','',item.audience || item.edition),make('small','',`${item.edition} · ${item.seller}`)); media.append(summary) }
  root.append(media)
  const related = section('함께 살펴보기')
  const links = make('div','detail-related')
  const others = items.filter(x => x.group === item.group && x.id !== item.id).slice(0,3)
  for (const other of others) links.append(anchor(`product-detail.html?id=${encodeURIComponent(other.id)}`,other.name,true))
  if (item.id === 'noli') links.append(anchor('product-detail.html?id=gumroad-noli-three-korean-folk-games','같은 NOLI · Gumroad판',true))
  if (item.id === 'gumroad-noli-three-korean-folk-games') links.append(anchor('product-detail.html?id=noli','같은 NOLI · itch.io판',true))
  related.append(links); root.append(related)
} catch {
  root.replaceChildren(make('p','detail-empty','상품 정보를 찾지 못했습니다. 전체 상품 목록에서 다시 선택해 주세요.'), anchor('catalog-items.html','상품 목록 보기'))
}
